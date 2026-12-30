# DOC-002 — Preservação dos originais

`originals.zip` preserva os oito arquivos de origem byte a byte. O manifesto registra a ordem, os tamanhos e os hashes. A concatenação literal segue a ordem I–VIII, sem separadores, em `literal-concatenation.bin`.

Execute `python docs/architecture/preservation/doc002/verify.py` na raiz do repositório para comparar os arquivos com os hashes do Anexo C.
