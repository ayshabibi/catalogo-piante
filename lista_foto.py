import os
files = sorted(f for f in os.listdir('catalogo-piante-foto') if f.lower().endswith('.png'))
print('totale foto:', len(files))
print()
for f in files:
    print(repr(f))
