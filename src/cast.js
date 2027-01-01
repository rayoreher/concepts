// Who is met in the street of palaces, in the clothes of each time. a: the 1550s, b: the 1620s, c: about 1680 to 1740, d: about 1820, e: 1893, f: the 1940s, g: today.
const hose='#d6ccb2';
export const CAST={
 // the 1550s: flat caps, short doublets, round breeches
 surveyor:{coat:'#3a3f36',hem:.84,breech:'#3a3f36',puff:1.18,hose:'#6a6a5a',sleeve:1.15,cloak:'#3f413f',cloakto:.72,hat:'cap',hatc:'#353334',ruff:.088,hair:'#3a2c20',beard:.9,seed:31,skin:'#c59a7e',h:1.01},
 owner:{coat:'#5a2430',hem:.82,breech:'#5a2430',puff:1.24,hose:'#8a3038',sleeve:1.22,cloak:'#44343b',cloakto:.66,hat:'cap',hatc:'#3f2d34',ruff:.090,hair:'#6a5a48',beard:1,old:.2,seed:32,skin:'#d0a68c',h:1.02},
 mason:{coat:'#b9ab8c',hem:.82,breech:'#7a664c',hose:'#a89a7c',boots:'#4a3626',apron:'#8a6a48',hat:'cap',hatc:'#8a5a3a',hair:'#2a201a',stubble:1,seed:3,skin:'#a57353',sleeve:1.15},
 mason2:{coat:'#7a7264',shirt:'#c6b896',hem:.84,breech:'#4a4a48',hose:'#8f8266',boots:'#3a2c22',hat:'straw',hatc:'#b89a62',hair:'#3a2c22',beard:1,seed:7,skin:'#b07f60',h:1.02},
 drover:{coat:'#8a7452',hem:.72,breech:'#5a4c3a',hose:'#9a8c6c',boots:'#3a2c22',boot:.12,hat:'wide',hatc:'#6a5236',cock:0,hair:'#2e241c',beard:1,seed:33,skin:'#a06e50',h:1},
 seller:{woman:1,dress:1,coat:'#7a5a3a',hem:.12,apron:'#c9bd9c',hat:'scarf',hatc:'#d8cdae',seed:34,skin:'#bb8a6c',hair:'#3a2a20',old:.2},
 // the 1620s: broad hats, ruffs and falling collars, full breeches, stockings
 noble:{coat:'#333036',hem:.84,breech:'#333036',puff:1.25,hose:'#3f3d44',cloak:'#2b292d',cloakto:.52,hat:'wide',hatc:'#2d2b2e',ruff:.128,hair:'#3a2a20',beard:.7,seed:9,skin:'#c9a088',sleeve:1.18,h:1.02},
 guest:{coat:'#6a2c34',hem:.80,breech:'#8a7440',puff:1.28,hose:'#c8b480',garter:'#c8a050',cloak:'#3a2a30',cloakto:.56,hat:'wide',hatc:'#3a2c26',plume:'#e6dcc4',band:'#c8a050',fall:'#ece5d2',cut:'long',hair:'#7a5a34',beard:.6,seed:10,skin:'#d2a88e',sleeve:1.25,h:1.03},
 dame:{woman:1,dress:1,coat:'#274a3c',hem:.03,flare:1.38,sleeve:1.45,cut:'bun',ruff:.132,seed:6,skin:'#dab098',hair:'#4a3020',h:.97},
 widow:{woman:1,dress:1,coat:'#38363b',hem:.03,flare:1.22,sleeve:1.25,hat:'hood',hatc:'#322f34',fall:'#e0d8c6',seed:35,skin:'#cda38a',hair:'#8a8478',old:.3,h:.95},
 maid:{woman:1,dress:1,coat:'#6a6f78',hem:.10,apron:'#d2c8b0',hat:'scarf',hatc:'#dcd2ba',seed:5,skin:'#c3957a',hair:'#3a2a20'},
 servant:{coat:'#8a3a2a',hem:.80,breech:'#b89a50',puff:1.2,hose:'#e0d6bc',garter:'#8a3a2a',hat:'none',cut:'short',fall:'#e6dfcc',hair:'#3a281c',seed:12,skin:'#c39274',sleeve:1.15},
 bearer:{coat:'#3a5a6a',hem:.76,flare:1.03,breech:'#4a4238',puff:1.14,hose,hat:'wide',hatc:'#3a3028',cock:0,fall:'#cfc5ab',hair:'#2e241c',stubble:1,seed:8,skin:'#b07e60',sleeve:1.12,h:1.03},
 carrier:{coat:'#8f7f62',shirt:'#cbbf9f',hem:.80,breech:'#5c5140',hose:'#a29474',boots:'#3a2c22',hat:'cap',hatc:'#6a4a36',hair:'#2e241c',beard:.8,seed:36,skin:'#a57352',sleeve:1.05,h:1},
 porter:{coat:'#3f4a3a',hem:.66,flare:1.04,breech:'#3f4a3a',puff:1.15,hose:'#b8ac90',garter:'#a88a4a',hat:'wide',hatc:'#44413b',fall:'#ddd4bd',band:'#a88a4a',hair:'#6a5a48',beard:1,old:.15,seed:37,skin:'#c0927a',sleeve:1.15,h:1.02},
 centurione:{coat:'#4a3a46',hem:.84,breech:'#4a3a46',puff:1.25,hose:'#6a6058',cloak:'#5a4636',cloakto:.56,hat:'wide',hatc:'#3a302c',band:'#a88a4a',ruff:.128,hair:'#8a7c6a',beard:1,old:.15,seed:64,skin:'#cba088',sleeve:1.18,h:1.0},
 strozzi:{grip:1,coat:'#8a745a',dress:1,hem:.10,flare:.84,apron:'#b9ab8c',hat:'none',cut:'short',fall:'#d8d0bc',hair:'#5a4230',beard:1,seed:61,skin:'#c39a7c',h:1.0},
 grinder:{coat:'#b8aa88',hem:.78,breech:'#5c5140',puff:1.12,hose:'#a29474',apron:'#9a7a54',hat:'cap',hatc:'#7a4a36',hair:'#3a281c',seed:62,skin:'#c8987a',sleeve:1.18,h:.88},
 lime:{coat:'#c6bca0',hem:.80,breech:'#6a6254',puff:1.08,hose:'#b0a688',boots:'#4a3a2c',apron:'#a8987a',hat:'scarf',hatc:'#c8bea4',hair:'#2e241c',stubble:1,seed:63,skin:'#a87856',sleeve:1.1,h:1.02},
 page:{coat:'#7a6a2e',hem:.84,breech:'#7a6a2e',puff:1.25,hose:'#e0d6bc',hat:'cap',hatc:'#5a2a26',plume:'#e6dcc4',fall:'#e6dfcc',hair:'#5a3a22',seed:38,skin:'#d2a588',h:.80},
 priest:{coat:'#343234',dress:1,hem:.05,flare:.86,hat:'wide',cock:0,hatc:'#2f2d2f',fall:'#ddd6c6',hair:'#8a8478',old:.4,seed:13,skin:'#c9a088'},
 // about 1680 to 1740: knee-long coats, wigs, three-cornered hats, wide skirts
 baron:{coat:'#4a2a30',hem:.44,flare:1.16,breech:'#4a2a30',puff:.95,hose:'#e4dcc6',shirt:'#e8e0cc',hat:'tri',hatc:'#322e2f',band:'#c8a050',hair:'#b9ab92',wig:1,cut:'long',seed:39,skin:'#d2a88e',sleeve:1.25,h:1.02},
 baroness:{woman:1,dress:1,coat:'#7a8fa0',hem:.03,flare:1.52,sleeve:1.05,cut:'bun',apron:'#e2dac6',fall:'#efe8d6',seed:40,skin:'#dcb29a',hair:'#c9bfae',h:.97},
 footman:{coat:'#2f4a5a',hem:.46,flare:1.12,breech:'#b8a060',puff:.95,hose:'#e4dcc6',shirt:'#d8cdb2',hat:'none',cut:'short',wig:.5,hair:'#d2c8b4',seed:41,skin:'#c9997c',sleeve:1.15,h:1.02},
 worker:{coat:'#8a7a5c',hem:.60,breech:'#5a5242',puff:1,hose:'#a29880',apron:'#9a7a54',hat:'tri',hatc:'#4a3c2c',hair:'#3a2c20',stubble:1,cut:'long',seed:42,skin:'#a87858',sleeve:1.1,h:1},
 // about 1820
 dandy:{coat:'#2c3a4a',hem:.50,tail:1,legs:'#b8ab8a',legw:.84,hat:'top',hatc:'#322f30',shirt:'#e6dfcc',collar:'#e6dfcc',hair:'#4a3424',seed:43,skin:'#d2a88e',sleeve:1.1,h:1.03},
 muslin:{woman:1,dress:1,coat:'#d8cdb4',hem:.06,flare:.82,shawl:'#9a4a3a',hat:'straw',hatc:'#d2b884',band:'#4a6a7a',cut:'bun',seed:44,skin:'#dcb29a',hair:'#3a2418',h:.96},
 mezzaro:{woman:1,dress:1,coat:'#6a4a4a',hem:.08,flare:.95,shawl:'#e6dcc6',hat:'hood',hatc:'#e6dcc6',seed:45,skin:'#c99c80',hair:'#3a2a20',h:.96},
 // 1893
 gent:{coat:'#404249',hem:.50,flare:1.02,legs:'#6a675f',hat:'top',hatc:'#2d2c2e',hair:'#4a3a2c',beard:.9,shirt:'#ddd6c4',seed:11,skin:'#c9a088',h:1.03},
 clerk93:{coat:'#4f4a42',hem:.76,legs:'#5a564e',hat:'felt',hatc:'#413d3b',hair:'#2e241c',shirt:'#ddd6c4',collar:'#e4ddca',seed:46,skin:'#cfa488',h:1.0},
 lady:{woman:1,dress:1,coat:'#7a4a5a',hem:.04,flare:.98,hat:'straw',hatc:'#caa878',band:'#3a4a5a',cut:'bun',collar:'#e8dfca',sleeve:1.5,seed:16,skin:'#d8ae96',hair:'#4a3020',h:.97},
 girl93:{woman:1,dress:1,coat:'#c9b48e',hem:.34,flare:.92,legs:'#413f41',legw:.72,apron:'#e6dfcc',hat:'straw',hatc:'#d8bc86',band:'#8a3a34',cut:'long',hair:'#6a4226',seed:47,skin:'#dcb29a',h:.66},
 boy:{coat:'#4a5a6a',shirt:'#d0c7b0',hem:.84,breech:'#5a5048',puff:.9,hose:'#3a3634',boot:.12,hat:'flat',hatc:'#5a4c3c',hair:'#3a281c',seed:17,skin:'#cfa083',h:.70},
 carter:{coat:'#5a4a38',shirt:'#b9b09a',hem:.84,legs:'#4c4a48',boot:.26,boots:'#2a211b',hat:'felt',hatc:'#5a4a38',hair:'#2e241c',beard:.9,seed:14,skin:'#a97a5c',h:1.01},
 coachman:{coat:'#26303a',hem:.52,flare:1.06,legs:'#26303a',boot:.34,boots:'#1e1a18',hat:'top',hatc:'#29282d',band:'#8a7a4a',hair:'#8a7a64',beard:.8,seed:48,skin:'#c08a70',h:1.02},
 market:{woman:1,dress:1,coat:'#4f4a5c',hem:.09,apron:'#a7a08c',shawl:'#8a4a3a',hat:'scarf',hatc:'#7a5a44',hair:'#5a4636',seed:15,skin:'#c39a80',old:.35},
 nurse:{woman:1,dress:1,coat:'#3a4254',hem:.07,flare:.94,apron:'#e8e2d2',collar:'#e8e2d2',hat:'cap',hatc:'#e8e2d2',cut:'bun',hair:'#4a3020',seed:49,skin:'#d2a78c',h:.96},
 usher:{coat:'#26344a',hem:.60,flare:1.02,legs:'#26344a',hat:'flat',hatc:'#1e2a3c',band:'#c8a050',hair:'#8a8478',beard:1,shirt:'#d8d0bc',seed:18,skin:'#c9a088',old:.3,h:1.01},
 curate:{coat:'#343234',dress:1,hem:.05,flare:.84,hat:'felt',hatc:'#2f2d2f',collar:'#ddd6c6',hair:'#8a8478',old:.35,seed:50,skin:'#c9a088'},
 // the 1940s and the years of repair
 man42:{coat:'#5a5648',hem:.74,legs:'#4a4840',hat:'felt',hatc:'#4a443a',shirt:'#cfc7b4',hair:'#3a2c20',seed:51,skin:'#c39274',h:1.01},
 woman42:{woman:1,dress:1,coat:'#5f4a48',hem:.38,flare:.84,bare:1,legw:.80,boot:.08,boots:'#3a2c24',hat:'scarf',hatc:'#8a7a62',hair:'#3a2a20',seed:52,skin:'#cfa083',h:.97},
 work42:{coat:'#4a5a6c',hem:.80,legs:'#4a5a6c',boot:.14,boots:'#2c241e',hat:'flat',hatc:'#6a6254',hair:'#2a201a',stubble:1,seed:53,skin:'#b07e60',h:1.01},
 // today
 now1:{woman:1,dress:1,coat:'#3f7d86',hem:.36,flare:1.02,bare:1,legw:.76,boot:.07,boots:'#e6e2d8',cut:'long',hair:'#1f1612',seed:22,skin:'#8a5f46',h:.98},
 now2:{coat:'#c4574a',hem:.82,sleeve:1.14,legs:'#2f3238',boot:.09,boots:'#efebe0',cut:'short',hat:'none',hair:'#2a1e18',beard:.6,seed:23,skin:'#c39274',pack:'#2f3338',h:1.02},
 clerk:{coat:'#333b48',hem:.78,legs:'#333b48',shirt:'#e2ddd0',cut:'short',hat:'none',hair:'#1f1814',seed:19,skin:'#c0906f',h:1.03,boot:.09},
 girl:{woman:1,coat:'#e0dccf',hem:.86,legs:'#3f5a80',legw:.82,boot:.08,boots:'#c9c4b8',cut:'long',hair:'#4a2e1c',seed:21,skin:'#d2a78c',h:.97},
 nonno:{coat:'#8a8f7c',shirt:'#dcd6c6',hem:.80,legs:'#6a655c',hat:'flat',hatc:'#8f8a7c',hair:'#c9c4b8',old:.55,seed:24,skin:'#cfa58c',h:.98,boot:.09},
 nonna:{woman:1,coat:'#7a5a6a',hem:.72,legs:'#4a4650',legw:.9,boot:.08,boots:'#3a3430',cut:'bun',hair:'#d2ccc0',old:.5,seed:54,skin:'#d2a890',h:.93},
 kid:{coat:'#5a94b8',hem:.84,legs:'#4a5058',cut:'short',hat:'none',boots:'#d84a3a',boot:.09,hair:'#5a3a22',seed:25,skin:'#d2a78c',pack:'#c8a040',h:.72},
 kid2:{woman:1,coat:'#d8b44a',hem:.82,legs:'#5a4a6a',cut:'long',boots:'#e0dcd0',boot:.09,hair:'#2a1a14',seed:55,skin:'#a87656',pack:'#a84a5a',h:.72},
 crew:{coat:'#3a5a48',hem:.84,legs:'#4a4a44',legw:1.04,boot:.10,boots:'#3a3430',hat:'flat',hatc:'#2f4a3c',hair:'#2a1e18',stubble:1,seed:56,skin:'#a87656',h:1.02},
 bride:{woman:1,dress:1,coat:'#efe9dc',hem:.02,flare:1.16,cut:'bun',hair:'#3a241a',seed:26,skin:'#d2a78c',sleeve:.96,h:.98}};
// who paints holds a brush: the right hand is closed round it
CAST.gentv={...CAST.gent,grip:1,hat:'none',cut:'short'};CAST.ladyv={...CAST.lady,grip:1,hat:'none',apron:'#b9ab8c'};
