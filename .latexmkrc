$pdf_mode = 4;          # LuaLaTeX
$out_dir = 'build';
$bibtex_use = 2;        # biber
$lualatex = 'lualatex -interaction=nonstopmode -file-line-error -synctex=1 %O %S';
@default_files = ('main.tex');
