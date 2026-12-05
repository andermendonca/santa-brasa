export const siteConfig={
name:'Santa Brasa',logo:null,city:'Lisboa',country:'Portugal',locale:'pt-PT',currency:'EUR',isDemo:true,
slogan:'As melhores noites começam à mesa.',signature:'Da nossa brasa para a sua mesa.',
address:null,phone:null,whatsappNumber:null,instagramUrl:null,openingHours:null,deliveryAreas:[],deliveryFee:null,
orderTypes:{takeaway:true,delivery:true},twoFlavours:{enabled:false,priceRule:'highest'},
platforms:{uberEats:null,glovo:null,boltFood:null,ownOrdering:null},
paymentMethods:[],availablePaymentFields:['MB WAY','Multibanco','Cartão','Pagamento na recolha','Pagamento na entrega'],
allergens:null,testimonials:[],legal:{companyName:null,nif:null,privacy:null,cookies:null,allergens:null},
palette:{tomato:'#C72D23',ember:'#F27824',gold:'#FFC857',flour:'#F6E9D0',basil:'#49613B',coal:'#1C1713'},
photos:{hero:'hero-pt.webp',dough:'massa.webp',oven:'forno-pt.webp',slice:'fatia-pt.webp',space:'editorial-ambiente.webp',friends:'editorial-convivio.webp',box:'editorial-embalagem.webp',menus:'editorial-menus.webp'},
seo:{title:'Santa Brasa | Pizzaria Artesanal em Lisboa',description:'Descubra a Santa Brasa, uma experiência de pizza artesanal inspirada na tradição italiana e no prazer de partilhar bons momentos à mesa.',origin:'https://santa-brasa-experiencia-artesanal.andersonmurilo65.chatgpt.site'}
};
const p=(id,name,price,category,ingredients,description,image)=>({id,name,price,category,ingredients,description,image,available:true,size:category==='Clássicas'||category==='De autor'?'Individual · aprox. 30 cm':null,allergens:null});
export const products=[
p('margherita','Margherita',1090,'Clássicas','Molho de tomate, mozzarella e manjericão fresco.','Simples, equilibrada e intemporal. Um clássico que prova que não é preciso muito para criar uma grande pizza.','menu-margherita.webp'),
p('prosciutto-funghi','Prosciutto e Funghi',1350,'Clássicas','Molho de tomate, mozzarella, fiambre e cogumelos.','Uma combinação delicada, com o sabor dos cogumelos e a suavidade do queijo fundido.','menu-prosciutto-funghi.webp'),
p('pepperoni','Pepperoni',1390,'Clássicas','Molho de tomate, mozzarella e pepperoni.','Intensa, ligeiramente picante e cheia de personalidade.','menu-pepperoni.webp'),
p('quattro-formaggi','Quattro Formaggi',1450,'Clássicas','Mozzarella, gorgonzola, parmesão e provolone.','Uma combinação rica e cremosa, criada para quem não resiste a uma boa pizza de queijo.','menu-quattro-formaggi.webp'),
p('diavola','Diavola',1490,'Clássicas','Molho de tomate, mozzarella, salame picante e malagueta.','Uma pizza com carácter, intensidade e um toque de picante que convida à próxima fatia.','menu-diavola.webp'),
p('santa-brasa','Santa Brasa',1690,'De autor','Mozzarella, chouriço português, cebola roxa, tomate e orégãos.','A nossa interpretação da tradição italiana com um toque português. Intensa, aromática e cheia de personalidade.','hero-pt.webp'),
p('burrata-prosciutto','Burrata e Prosciutto',1750,'De autor','Molho de tomate, burrata, presunto curado, rúcula e azeite.','O contraste entre a cremosidade da burrata, o sabor do presunto e a frescura da rúcula.','menu-burrata-prosciutto.webp'),
p('mediterranica','Mediterrânica',1390,'De autor','Mozzarella, tomate cherry, courgette, azeitonas e manjericão.','Fresca, leve e inspirada nos sabores mediterrânicos.','menu-mediterranica.webp'),
p('funghi-trufa','Funghi e Trufa',1650,'De autor','Mozzarella, cogumelos, parmesão e azeite aromatizado com trufa.','Aromática, envolvente e delicadamente intensa.','menu-funghi-trufa.webp'),
p('frango-pesto','Frango e Pesto',1490,'De autor','Mozzarella, frango, tomate cherry e pesto de manjericão.','Sabores frescos e intensos, equilibrados em cada fatia.','menu-frango-pesto.webp'),
p('pao-alho','Pão de alho',450,'Entradas','Pão com alho.','Para abrir o apetite e começar a partilhar.',null),
p('pao-mozzarella','Pão de alho com mozzarella',590,'Entradas','Pão com alho e mozzarella.','Dourado por fora, com queijo fundido.',null),
p('bruschetta','Bruschetta de tomate e manjericão',550,'Entradas','Pão, tomate e manjericão.','Frescura e textura à primeira dentada.',null),
p('burrata','Burrata com tomate cherry',890,'Entradas','Burrata e tomate cherry.','Cremosidade e frescura para partilhar.',null),
p('tiramisu','Tiramisù',550,'Sobremesas','Café, cacau e creme.','Uma combinação clássica de café, cacau e cremosidade.',null),
p('panna-cotta','Panna cotta',490,'Sobremesas','Panna cotta e frutos vermelhos.','Uma sobremesa delicada, acompanhada por frutos vermelhos.',null),
p('chocolate','Pizza de chocolate',890,'Sobremesas','Base de pizza e chocolate.','Chocolate fundido sobre uma base dourada, para terminar a refeição da melhor forma.',null),
p('agua','Água',180,'Bebidas','','Para acompanhar a sua refeição.',null),
p('refrigerante','Refrigerantes',250,'Bebidas','','Variedade a confirmar.',null),
p('sumo','Sumo',280,'Bebidas','','Variedade a confirmar.',null),
p('cerveja','Cerveja',300,'Bebidas','','Variedade a confirmar.',null),
p('limonada','Limonada',350,'Bebidas','','Fresca e simples.',null)
];
export const menus=[
{id:'menu-dois',name:'Menu a Dois',price:2990,pizzas:2,drinks:2,starters:0,description:'Duas pizzas clássicas seleccionadas e duas bebidas participantes.',copy:'Porque os melhores momentos são ainda melhores quando partilhados.'},
{id:'menu-amigos',name:'Menu entre Amigos',price:4990,pizzas:3,drinks:3,starters:1,description:'Três pizzas seleccionadas, pão de alho e três bebidas participantes.',copy:'Junte os amigos. Nós tratamos das pizzas.'},
{id:'menu-familia',name:'Menu em Família',price:5990,pizzas:4,drinks:4,starters:2,description:'Quatro pizzas seleccionadas, duas entradas e quatro bebidas participantes.',copy:'Mais sabores, mais conversas e mais uma razão para reunir toda a família.'}
].map(m=>({...m,pizzaIds:['margherita','prosciutto-funghi','pepperoni','quattro-formaggi','diavola'],drinkIds:['agua','refrigerante','sumo'],starterIds:['pao-alho','bruschetta'],image:'editorial-menus.webp',category:'Menus',available:true}));
export const formatMoney=cents=>new Intl.NumberFormat(siteConfig.locale,{style:'currency',currency:siteConfig.currency}).format(cents/100);
export const subtotal=items=>items.reduce((sum,item)=>sum+item.price*item.quantity,0);
export const twoFlavourPrice=(a,b)=>siteConfig.twoFlavours.priceRule==='highest'?Math.max(a.price,b.price):Math.round((a.price+b.price)/2);

const imagesMap={'pao-alho':'pao-alho','pao-mozzarella':'pao-alho-mozzarella',bruschetta:'bruschetta',burrata:'burrata',tiramisu:'tiramisu','panna-cotta':'panna-cotta',chocolate:'chocolate'};
products.forEach(p=>{if(imagesMap[p.id])p.image='menu-'+imagesMap[p.id]+'.webp'});
