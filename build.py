import os,json,re,html
from pathlib import Path
from urllib.parse import urlparse
root=Path('dist')
origin=os.getenv('PUBLIC_ORIGIN','https://rosegold-garden-kuantan-preview.placidchant512.chatgpt.site').rstrip('/')
production='PUBLIC_ORIGIN' in os.environ and not origin.endswith('.chatgpt.site')
assert origin.startswith('https://') and not urlparse(origin).path
template=Path('templates/home.html').read_text()
D=json.JSONDecoder().raw_decode((root/'languages.js').read_text().split('=',1)[1])[0]
langs=['en','ms','zh']
codes=['en','ms','zh-Hans']
urls=homes=['/','/ms/','/zh/']
business={'@type':'LodgingBusiness','@id':origin+'/#guesthouse','name':'Rosegold Garden','telephone':'+60172619990','email':'rosegoldgarden733@gmail.com','numberOfRooms':20,'checkinTime':'14:00','checkoutTime':'12:00','url':origin+'/','image':[origin+'/'+x+'.jpg' for x in ['queen','twin','plus','family','deluxe','dq']],'address':{'@type':'PostalAddress','streetAddress':'PT 88777, Jalan Haji Ahmad 7, Sri Pahang Business Center','addressLocality':'Kuantan','addressRegion':'Pahang','postalCode':'25300','addressCountry':'MY'}}
for i,language in enumerate(langs):
 home=homes[i]
 def T(*v):return v[i]
 def tx(x):return D[x][i-1] if i and x in D else x
 def change(m):
  x=html.unescape(m[1].strip())
  return '>'+m[1].replace(m[1].strip(),html.escape(tx(x),quote=False))+'<' if x else m[0]
 path=urls[i]
 page=template
 page=page.replace('lang="en"><meta','lang="'+codes[i]+'"><meta')
 title=T('Whole House Rental in Kuantan | Rosegold Garden Homestay','Homestay Kuantan | Sewa Satu Rumah di Rosegold Garden','Rosegold Garden 关丹包栋民宿｜20 间客房，约 60 人入住')
 desc=T('Book all 20 en-suite rooms in Kuantan town exclusively for your group of around 60. Plan a family reunion, wedding guest stay or corporate retreat.','Sewa seluruh homestay di pusat bandar Kuantan untuk kira-kira 60 orang. 20 bilik dengan bilik air sendiri untuk rombongan kahwin, hari keluarga dan lawatan berkumpulan.','关丹市中心包栋民宿，20 间独立卫浴客房，约可住 60 人。全栋专属，有电梯及停车位，适合婚宴亲友、家庭聚会、公司团建和学校旅行。')
 meta='<title>'+html.escape(title)+'</title><meta name="description" content="'+desc+'"><link rel="canonical" href="'+origin+path+'">'
 meta+=''.join(f'<link rel="alternate" hreflang="{l}" href="{origin}{u}">' for l,u in zip(codes+['x-default'],urls+[urls[0]]))
 meta+='<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org','@graph':[business,{'@type':'WebPage','url':origin+path,'name':title,'description':desc,'inLanguage':codes[i],'about':{'@id':business['@id']}}]},ensure_ascii=False)+'</script>'
 page=re.sub('<title>.*?</title>',lambda m:meta,page)
 if production:page=page.replace('noindex,nofollow','index,follow')
 a,b=page.split('<header>',1);b,c=b.split('<script src="languages.js">',1)
 b=re.sub(r'>([^<>]*)<',change,'<header>'+b)
 b=re.sub(r'(aria-label|alt)="([^"]+)"',lambda m:m[1]+'="'+tx(m[2])+'"',b)
 for j,l in enumerate(langs):
  b=re.sub('<button lang="'+l+'"([^>]*)>(.*?)</button>',lambda m:'<a href="'+urls[j]+'" lang="'+l+'"'+m[1]+(' aria-current="page"' if j==i else '')+'>'+m[2]+'</a>',b)
 page=a+b+'<script src="languages.js">'+c
 page=re.sub(r'(src|href)="([a-z0-9]+\.(?:css|js|webp|jpg|png))"',r'\1="/\2"',page)
 page=page.replace('src="logo.png"','src="/logo.png"')
 target=root/path.strip('/')
 target.mkdir(parents=True,exist_ok=True)
 (target/'index.html').write_text(page)
(root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/">'+''.join('<url><loc>'+origin+p+'</loc></url>' for p in homes)+'</urlset>')
(root/'robots.txt').write_text('User-agent: *\nAllow: /\n'+('Sitemap: '+origin+'/sitemap.xml\n' if production else ''))
