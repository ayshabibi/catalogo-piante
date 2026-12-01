import zlib, re

with open('LEGENDA FOTO PIANTE.pdf', 'rb') as f:
    data = f.read()

streams = re.findall(rb'stream\r?\n(.*?)endstream', data, re.DOTALL)

# Build byte->unicode mapping from CMap (Adobe-Identity-UCS with ToUnicode style)
# begincodespacerange <00><FF> : source is single byte
ranges = []   # (start, end, dst_start_unicode)
chars = {}    # single byte -> unicode

for s in streams:
    try:
        d = zlib.decompress(s.strip())
    except Exception:
        continue
    if b'begincmap' in d:
        text = d.decode('latin1')
        # bfchar <XX> <YYYY>
        for src, dst in re.findall(r'<([0-9A-Fa-f]{2})>\s*<([0-9A-Fa-f]{4})>', text):
            chars[int(src,16)] = int(dst,16)
        # bfrange <X> <X> <YYYY> (source single byte)
        for s1, s2, d1 in re.findall(r'<([0-9A-Fa-f]{2})>\s*<([0-9A-Fa-f]{2})>\s*<([0-9A-Fa-f]{4})>', text):
            ranges.append((int(s1,16), int(s2,16), int(d1,16)))

def byte_to_char(b):
    if b in chars:
        return chr(chars[b])
    for start, end, dst in ranges:
        if start <= b <= end:
            return chr(dst + (b - start))
    return chr(b)  # fallback: identity

# Now decode text from (\x..) Tj and [ (...)(...) ] TJ operators.
# The bytes inside (...) are raw glyph codes (each byte == code).
def unescape(s):
    # handle PDF string backslash escapes
    out = bytearray()
    i = 0
    while i < len(s):
        c = s[i]
        if c == 0x5c and i + 1 < len(s):  # backslash
            n = s[i+1]
            # octal escapes \ddd
            if 0x30 <= n <= 0x37:
                j = i + 1
                oct_digits = ''
                while j < len(s) and 0x30 <= s[j] <= 0x37 and len(oct_digits) < 3:
                    oct_digits += chr(s[j])
                    j += 1
                out.append(int(oct_digits, 8))
                i = j
            else:
                mp = {0x6e: 0x0a, 0x72: 0x0d, 0x74: 0x09}
                out.append(mp.get(n, n))
                i += 2
        else:
            out.append(c); i += 1
    return bytes(out)

def decode_display(txt):
    # txt is latin1 bytes where each byte is a glyph code
    return ''.join(byte_to_char(b) for b in txt)

# Extract all (..) Tj and [ (..) ... ] TJ content in stream order
all_text = []
for s in streams:
    try:
        d = zlib.decompress(s.strip())
    except Exception:
        continue
    if b'BT' not in d:
        continue
    # find all (...) Tj and (...) TJ and [ ... ] TJ
    # Split into chunks by BT...ET blocks to preserve reading order
    for block in re.findall(rb'BT(.*?)ET', d, re.DOTALL):
        parts = re.findall(rb'\((.*?)\)', block, re.DOTALL)
        line = ''
        for p in parts:
            u = unescape(p)
            line += decode_display(u)
        if line.strip():
            line = re.sub(r'\s+', ' ', line)
            all_text.append(line)

for t in all_text:
    print(t)

