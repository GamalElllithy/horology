const BRANDS = {
  valcourt: {name:'Maison Valcourt', city:'Geneva', founded:1858, tag:'Patience, polished by hand.',
    philosophy:'Valcourt believes a watch should look calm from across the room and reveal its complexity only up close. Every line is drawn to be quiet.',
    craft:'Cases are cut from solid blocks and finished with grained and polished surfaces side by side. Movements are assembled, taken apart and assembled again before they are cased.',
    milestones:[[1858,'Étienne Valcourt opens a small workshop above a Geneva bookbinder.'],[1899,'First pocket chronometer certified for a rail company.'],[1934,'The Regent is introduced, a round dress watch with a domed dial.'],[1967,'In-house automatic caliber VC-67 enters production.'],[2019,'The Skeleton Grand reveals the full going train.']],
    collections:['Regent','Skeleton']},
  aurelian: {name:'Aurelian & Co.', city:'Le Locle', founded:1921, tag:'Built for the wrist that never sits still.',
    philosophy:'Aurelian designs for use. Strong shapes, legible dials, and a case that looks better after ten years of scratches.',
    craft:'Steel and titanium cases are machined, then bead-blasted. Each automatic movement is regulated in six positions and tested across a full week.',
    milestones:[[1921,'Founded by two mechanics from the Jura mountains.'],[1948,'The Altimar diver is tested to 200 metres by a harbour crew.'],[1973,'Introduction of the integrated bracelet Corsa.'],[1999,'Titanium cases become standard across the range.'],[2022,'Altimar Deep reaches 500 metres of water resistance.']],
    collections:['Altimar','Corsa']},
  nordhavn: {name:'Nordhavn', city:'Copenhagen', founded:1974, tag:'Less dial. More day.',
    philosophy:'Nordhavn takes the Scandinavian idea that good design disappears. Thin, clear and accurate to the second, month after month.',
    craft:'High-grade quartz modules are hand-adjusted and sealed into slim cases. Strap leather is vegetable tanned in small batches.',
    milestones:[[1974,'First slim quartz model, 5.9 mm thick.'],[1986,'The Fjord dial is drawn with only twelve markers.'],[2001,'Solar-assisted quartz introduced.'],[2015,'Recycled steel cases across the range.'],[2024,'Fjord Slim returns in a 36 mm size.']],
    collections:['Fjord']}
};
const WATCHES = [
 {id:'regent-ivory',brand:'valcourt',coll:'Regent',name:'Regent Ivory',style:'Dress',material:'Rose gold',movement:'Mechanical',price:18400,size:38,wr:30,reserve:46,func:'Time, small seconds',dial:'#efe6d2',strap:'#4a2f20',strapName:'Alligator, dark brown',caseCol:'#d8a98a',caseName:'18k rose gold',hands:'#2a2018',story:'Named for the first Regent of 1934, the Ivory keeps its domed dial and slim lugs. It is wound by hand each morning, a ritual the maison refuses to retire.'},
 {id:'regent-noir',brand:'valcourt',coll:'Regent',name:'Regent Noir',style:'Dress',material:'Steel',movement:'Mechanical',price:9800,size:38,wr:30,reserve:46,func:'Time, small seconds',dial:'#15171a',strap:'#1b1b1d',strapName:'Calf leather, black',caseCol:'#c3c7cc',caseName:'Polished steel',hands:'#e9dfc4',story:'The same movement as the Ivory in a stern black outfit. It was designed for evening, and for people who check the time rarely.'},
 {id:'skeleton-grand',brand:'valcourt',coll:'Skeleton',name:'Skeleton Grand',style:'Complication',material:'Champagne gold',movement:'Automatic',price:32500,size:41,wr:50,reserve:60,func:'Time, open-worked dial',dial:'#201a14',strap:'#2b1d14',strapName:'Alligator, espresso',caseCol:'#d9c28a',caseName:'18k champagne gold',hands:'#f0e2b8',story:'The bridges are cut away so the going train can be seen working. Four hundred hours of hand finishing go into each piece.'},
 {id:'altimar-200',brand:'aurelian',coll:'Altimar',name:'Altimar 200',style:'Diver',material:'Steel',movement:'Automatic',price:4600,size:42,wr:200,reserve:70,func:'Time, date, rotating bezel',dial:'#0e2a47',strap:'#1d1d1f',strapName:'Rubber, black',caseCol:'#b9bfc6',caseName:'Brushed steel',hands:'#f4f1e8',story:'Descended from the 1948 harbour diver. The bezel clicks like a ratchet and the lume lasts through a long night shift.'},
 {id:'altimar-deep',brand:'aurelian',coll:'Altimar',name:'Altimar Deep',style:'Diver',material:'Titanium',movement:'Automatic',price:6900,size:44,wr:500,reserve:72,func:'Time, date, helium valve',dial:'#101010',strap:'#3a3d40',strapName:'Titanium bracelet',caseCol:'#8d9296',caseName:'Grade 5 titanium',hands:'#e6e6e6',story:'Rated to 500 metres and lighter than steel by a third. Made for people who actually go there, and for people who like knowing they could.'},
 {id:'corsa-gt',brand:'aurelian',coll:'Corsa',name:'Corsa GT',style:'Sport',material:'Steel',movement:'Automatic',price:7200,size:40,wr:100,reserve:68,func:'Time, date, integrated bracelet',dial:'#5c1520',strap:'#b9bfc6',strapName:'Steel bracelet',caseCol:'#c3c7cc',caseName:'Satin steel',hands:'#f4efe3',story:'The 1973 integrated bracelet, redrawn. The case flows into the links with no visible joint, and the burgundy dial changes colour with the light.'},
 {id:'fjord-slim',brand:'nordhavn',coll:'Fjord',name:'Fjord Slim',style:'Minimal',material:'Steel',movement:'Quartz',price:890,size:36,wr:50,reserve:0,func:'Time',dial:'#f4f2ec',strap:'#8a6a4a',strapName:'Vegetable-tanned leather, tan',caseCol:'#c8ccd0',caseName:'Recycled steel',hands:'#1b1b1b',story:'Twelve markers, two hands, no logo on the dial. It is only 6.1 mm thick and slips under a cuff without a fight.'},
 {id:'fjord-night',brand:'nordhavn',coll:'Fjord',name:'Fjord Night',style:'Minimal',material:'Steel',movement:'Quartz',price:940,size:36,wr:50,reserve:0,func:'Time',dial:'#1a2330',strap:'#232a33',strapName:'Mesh, blackened steel',caseCol:'#7f8a96',caseName:'Blackened steel',hands:'#e8e2d0',story:'The Fjord after dark. The mesh strap is knitted from a single steel thread and adjusts at any point.'},
 {id:'fjord-solar',brand:'nordhavn',coll:'Fjord',name:'Fjord Solar',style:'Sport',material:'Titanium',movement:'Quartz',price:1290,size:39,wr:100,reserve:0,func:'Time, date, solar charge',dial:'#2e4a3a',strap:'#2a2a2a',strapName:'Recycled fabric, charcoal',caseCol:'#9ea3a7',caseName:'Titanium',hands:'#f1ecd9',story:'Charges from any light, indoors or out, and keeps running for six months in a drawer.'}
];
const OPTIONS = {
  dial:[['Ivory','#efe6d2'],['Midnight','#15171a'],['Navy','#0e2a47'],['Burgundy','#5c1520'],['Forest','#2e4a3a'],['Champagne','#d9c28a']],
  strap:[['Brown','#4a2f20'],['Black','#1b1b1d'],['Tan','#8a6a4a'],['Steel','#b9bfc6'],['Navy','#1a2a44']],
  caseCol:[['Steel','#c3c7cc'],['Rose gold','#d8a98a'],['Champagne','#d9c28a'],['Titanium','#8d9296'],['Black','#2b2b2e']],
  band:[['Leather','leather'],['Bracelet','bracelet'],['Mesh','mesh']]
};
