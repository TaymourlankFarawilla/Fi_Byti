import os, glob
from openpyxl import load_workbook
p=r'D:\Temporary Personal Folder\depi\Round 5\01- Technical\04_Final Project Files\02_Accepted Working Documents'
for f in glob.glob(p+r'\*.xlsx'):
    name=os.path.basename(f)
    if name[:3] in ('008','010','011'):
        print('\n###',name)
        wb=load_workbook(f,data_only=True,read_only=True)
        for ws in wb.worksheets:
            print('##',ws.title)
            for row in ws.iter_rows(values_only=True):
                vals=[str(x) for x in row if x is not None]
                if vals: print(' | '.join(vals))
