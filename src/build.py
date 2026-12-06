import re
sh=open('shell.html').read()
data=''.join(open(f).read()+'\n' for f in ['data_2025_p1_a.js','data_2025_p1_b.js','data_2025_p1_c.js','data_2025_p2_a.js','data_2025_p2_b.js','data_2025_p2_c.js','data_2024_p1_a.js','data_2024_p1_b.js','data_2024_p1_c.js','data_2024_p2_a.js','data_2024_p2_b.js','data_2024_p2_c.js','data_2023_p1_a.js','data_2023_p1_b.js','data_2023_p2_a.js','data_2023_p2_b.js','data_2023_p2_c.js','data_2022_p1_a.js','data_2022_p1_b.js','data_2022_p2_a.js','data_2022_p2_b.js','data_2022_p2_c.js','data_2021_p1_a.js','data_2021_p1_b.js','data_2021_p1_c.js','data_2021_p2_a.js','data_2021_p2_b.js','data_2021_p2_c.js','data_2020_p1_a.js','data_2020_p1_b.js','data_2020_p1_c.js','data_2020_p2_a.js','data_2020_p2_b.js','data_2020_p2_c.js','data_2019_p1_a.js','data_2019_p1_b.js','data_2019_p1_c.js','data_2019_p2_a.js','data_2019_p2_b.js','data_2019_p2_c.js','data_2018_p1_a.js','data_2018_p1_b.js','data_2018_p1_c.js','data_2018_p2_a.js','data_2018_p2_b.js','data_2018_p2_c.js','data_2017_p1_a.js','data_2017_p1_b.js','data_2017_p1_c.js','data_2017_p2_a.js','data_2017_p2_b.js','data_2017_p2_c.js'])
howto=open('howto.js').read() if __import__('os').path.exists('howto.js') else ''
sh=sh.replace('/*__DATA__*/',data+howto).replace('/*__APP__*/',open('app.js').read())
open('../index.html','w').write(sh)
print(len(sh))
