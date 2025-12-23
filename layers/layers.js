ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:23890").setExtent([461514.773618, 9906013.869812, 596393.449079, 9983836.898116]);
var wms_layers = [];

var format_Jagung2025_0 = new ol.format.GeoJSON();
var features_Jagung2025_0 = format_Jagung2025_0.readFeatures(json_Jagung2025_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23890'});
var jsonSource_Jagung2025_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jagung2025_0.addFeatures(features_Jagung2025_0);
var lyr_Jagung2025_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jagung2025_0, 
                style: style_Jagung2025_0,
                popuplayertitle: 'Jagung 2025',
                interactive: true,
    title: 'Jagung 2025<br />\
    <img src="styles/legend/Jagung2025_0_0.png" /> 0,7<br />\
    <img src="styles/legend/Jagung2025_0_1.png" /> 1,4<br />\
    <img src="styles/legend/Jagung2025_0_2.png" /> 1,5<br />\
    <img src="styles/legend/Jagung2025_0_3.png" /> 10,7<br />\
    <img src="styles/legend/Jagung2025_0_4.png" /> 11,9<br />\
    <img src="styles/legend/Jagung2025_0_5.png" /> 13,8<br />\
    <img src="styles/legend/Jagung2025_0_6.png" /> 16,9<br />\
    <img src="styles/legend/Jagung2025_0_7.png" /> 17,8<br />\
    <img src="styles/legend/Jagung2025_0_8.png" /> 18,9<br />\
    <img src="styles/legend/Jagung2025_0_9.png" /> 19,7<br />\
    <img src="styles/legend/Jagung2025_0_10.png" /> 21,4<br />\
    <img src="styles/legend/Jagung2025_0_11.png" /> 25,6<br />\
    <img src="styles/legend/Jagung2025_0_12.png" /> 3,4<br />\
    <img src="styles/legend/Jagung2025_0_13.png" /> 30,6<br />\
    <img src="styles/legend/Jagung2025_0_14.png" /> 4,1<br />\
    <img src="styles/legend/Jagung2025_0_15.png" /> 4,5<br />\
    <img src="styles/legend/Jagung2025_0_16.png" /> 4,9<br />\
    <img src="styles/legend/Jagung2025_0_17.png" /> 6,1<br />\
    <img src="styles/legend/Jagung2025_0_18.png" /> 8,7<br />\
    <img src="styles/legend/Jagung2025_0_19.png" /> <br />' });
var format_Jagung2024_1 = new ol.format.GeoJSON();
var features_Jagung2024_1 = format_Jagung2024_1.readFeatures(json_Jagung2024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23890'});
var jsonSource_Jagung2024_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jagung2024_1.addFeatures(features_Jagung2024_1);
var lyr_Jagung2024_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jagung2024_1, 
                style: style_Jagung2024_1,
                popuplayertitle: 'Jagung 2024',
                interactive: true,
    title: 'Jagung 2024<br />\
    <img src="styles/legend/Jagung2024_1_0.png" /> 0,9<br />\
    <img src="styles/legend/Jagung2024_1_1.png" /> 11,8<br />\
    <img src="styles/legend/Jagung2024_1_2.png" /> 13,8<br />\
    <img src="styles/legend/Jagung2024_1_3.png" /> 15,1<br />\
    <img src="styles/legend/Jagung2024_1_4.png" /> 15,7<br />\
    <img src="styles/legend/Jagung2024_1_5.png" /> 18,5<br />\
    <img src="styles/legend/Jagung2024_1_6.png" /> 19,6<br />\
    <img src="styles/legend/Jagung2024_1_7.png" /> 2,5<br />\
    <img src="styles/legend/Jagung2024_1_8.png" /> 20,2<br />\
    <img src="styles/legend/Jagung2024_1_9.png" /> 21,1<br />\
    <img src="styles/legend/Jagung2024_1_10.png" /> 23,0<br />\
    <img src="styles/legend/Jagung2024_1_11.png" /> 27,4<br />\
    <img src="styles/legend/Jagung2024_1_12.png" /> 33,1<br />\
    <img src="styles/legend/Jagung2024_1_13.png" /> 4,3<br />\
    <img src="styles/legend/Jagung2024_1_14.png" /> 4,5<br />\
    <img src="styles/legend/Jagung2024_1_15.png" /> 4,8<br />\
    <img src="styles/legend/Jagung2024_1_16.png" /> 5,6<br />\
    <img src="styles/legend/Jagung2024_1_17.png" /> 6,9<br />\
    <img src="styles/legend/Jagung2024_1_18.png" /> 7,6<br />\
    <img src="styles/legend/Jagung2024_1_19.png" /> 9,8<br />\
    <img src="styles/legend/Jagung2024_1_20.png" /> <br />' });
var format_Jagung2023_2 = new ol.format.GeoJSON();
var features_Jagung2023_2 = format_Jagung2023_2.readFeatures(json_Jagung2023_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23890'});
var jsonSource_Jagung2023_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jagung2023_2.addFeatures(features_Jagung2023_2);
var lyr_Jagung2023_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jagung2023_2, 
                style: style_Jagung2023_2,
                popuplayertitle: 'Jagung 2023',
                interactive: true,
    title: 'Jagung 2023<br />\
    <img src="styles/legend/Jagung2023_2_0.png" /> 1,0<br />\
    <img src="styles/legend/Jagung2023_2_1.png" /> 10,6<br />\
    <img src="styles/legend/Jagung2023_2_2.png" /> 12,6<br />\
    <img src="styles/legend/Jagung2023_2_3.png" /> 14,3<br />\
    <img src="styles/legend/Jagung2023_2_4.png" /> 16,2<br />\
    <img src="styles/legend/Jagung2023_2_5.png" /> 19,3<br />\
    <img src="styles/legend/Jagung2023_2_6.png" /> 21,0<br />\
    <img src="styles/legend/Jagung2023_2_7.png" /> 21,3<br />\
    <img src="styles/legend/Jagung2023_2_8.png" /> 22,4<br />\
    <img src="styles/legend/Jagung2023_2_9.png" /> 24,1<br />\
    <img src="styles/legend/Jagung2023_2_10.png" /> 28,9<br />\
    <img src="styles/legend/Jagung2023_2_11.png" /> 3,0<br />\
    <img src="styles/legend/Jagung2023_2_12.png" /> 34,5<br />\
    <img src="styles/legend/Jagung2023_2_13.png" /> 4,0<br />\
    <img src="styles/legend/Jagung2023_2_14.png" /> 5,2<br />\
    <img src="styles/legend/Jagung2023_2_15.png" /> 6,0<br />\
    <img src="styles/legend/Jagung2023_2_16.png" /> 6,5<br />\
    <img src="styles/legend/Jagung2023_2_17.png" /> 7,0<br />\
    <img src="styles/legend/Jagung2023_2_18.png" /> 7,5<br />\
    <img src="styles/legend/Jagung2023_2_19.png" /> <br />' });
var format_Jagung2022_3 = new ol.format.GeoJSON();
var features_Jagung2022_3 = format_Jagung2022_3.readFeatures(json_Jagung2022_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23890'});
var jsonSource_Jagung2022_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jagung2022_3.addFeatures(features_Jagung2022_3);
var lyr_Jagung2022_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jagung2022_3, 
                style: style_Jagung2022_3,
                popuplayertitle: 'Jagung 2022',
                interactive: true,
    title: 'Jagung 2022<br />\
    <img src="styles/legend/Jagung2022_3_0.png" /> 0,8<br />\
    <img src="styles/legend/Jagung2022_3_1.png" /> 1,0<br />\
    <img src="styles/legend/Jagung2022_3_2.png" /> 11,2<br />\
    <img src="styles/legend/Jagung2022_3_3.png" /> 11,5<br />\
    <img src="styles/legend/Jagung2022_3_4.png" /> 12,6<br />\
    <img src="styles/legend/Jagung2022_3_5.png" /> 13,5<br />\
    <img src="styles/legend/Jagung2022_3_6.png" /> 14,5<br />\
    <img src="styles/legend/Jagung2022_3_7.png" /> 17,8<br />\
    <img src="styles/legend/Jagung2022_3_8.png" /> 18,4<br />\
    <img src="styles/legend/Jagung2022_3_9.png" /> 19,6<br />\
    <img src="styles/legend/Jagung2022_3_10.png" /> 20,6<br />\
    <img src="styles/legend/Jagung2022_3_11.png" /> 22,3<br />\
    <img src="styles/legend/Jagung2022_3_12.png" /> 26,7<br />\
    <img src="styles/legend/Jagung2022_3_13.png" /> 31,8<br />\
    <img src="styles/legend/Jagung2022_3_14.png" /> 4,6<br />\
    <img src="styles/legend/Jagung2022_3_15.png" /> 5,1<br />\
    <img src="styles/legend/Jagung2022_3_16.png" /> 6,0<br />\
    <img src="styles/legend/Jagung2022_3_17.png" /> 6,2<br />\
    <img src="styles/legend/Jagung2022_3_18.png" /> 8,0<br />\
    <img src="styles/legend/Jagung2022_3_19.png" /> 9,4<br />\
    <img src="styles/legend/Jagung2022_3_20.png" /> <br />' });
var format_Padi2025_4 = new ol.format.GeoJSON();
var features_Padi2025_4 = format_Padi2025_4.readFeatures(json_Padi2025_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23890'});
var jsonSource_Padi2025_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Padi2025_4.addFeatures(features_Padi2025_4);
var lyr_Padi2025_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Padi2025_4, 
                style: style_Padi2025_4,
                popuplayertitle: 'Padi 2025',
                interactive: true,
    title: 'Padi 2025<br />\
    <img src="styles/legend/Padi2025_4_0.png" /> 1.015,7<br />\
    <img src="styles/legend/Padi2025_4_1.png" /> 1.110,5<br />\
    <img src="styles/legend/Padi2025_4_2.png" /> 1.210,3<br />\
    <img src="styles/legend/Padi2025_4_3.png" /> 1.280,9<br />\
    <img src="styles/legend/Padi2025_4_4.png" /> 1.380,2<br />\
    <img src="styles/legend/Padi2025_4_5.png" /> 1.690,4<br />\
    <img src="styles/legend/Padi2025_4_6.png" /> 20,2<br />\
    <img src="styles/legend/Padi2025_4_7.png" /> 258,5<br />\
    <img src="styles/legend/Padi2025_4_8.png" /> 276,1<br />\
    <img src="styles/legend/Padi2025_4_9.png" /> 33,1<br />\
    <img src="styles/legend/Padi2025_4_10.png" /> 402,8<br />\
    <img src="styles/legend/Padi2025_4_11.png" /> 520,1<br />\
    <img src="styles/legend/Padi2025_4_12.png" /> 540,3<br />\
    <img src="styles/legend/Padi2025_4_13.png" /> 640,6<br />\
    <img src="styles/legend/Padi2025_4_14.png" /> 655,2<br />\
    <img src="styles/legend/Padi2025_4_15.png" /> 725,9<br />\
    <img src="styles/legend/Padi2025_4_16.png" /> 79,5<br />\
    <img src="styles/legend/Padi2025_4_17.png" /> 880,4<br />\
    <img src="styles/legend/Padi2025_4_18.png" /> 910,4<br />\
    <img src="styles/legend/Padi2025_4_19.png" /> 995,6<br />\
    <img src="styles/legend/Padi2025_4_20.png" /> <br />' });
var format_Padi2024_5 = new ol.format.GeoJSON();
var features_Padi2024_5 = format_Padi2024_5.readFeatures(json_Padi2024_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23890'});
var jsonSource_Padi2024_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Padi2024_5.addFeatures(features_Padi2024_5);
var lyr_Padi2024_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Padi2024_5, 
                style: style_Padi2024_5,
                popuplayertitle: 'Padi 2024',
                interactive: true,
    title: 'Padi 2024<br />\
    <img src="styles/legend/Padi2024_5_0.png" /> 1.040,7<br />\
    <img src="styles/legend/Padi2024_5_1.png" /> 1.102,4<br />\
    <img src="styles/legend/Padi2024_5_2.png" /> 1.180,2<br />\
    <img src="styles/legend/Padi2024_5_3.png" /> 1.290,6<br />\
    <img src="styles/legend/Padi2024_5_4.png" /> 1.350,4<br />\
    <img src="styles/legend/Padi2024_5_5.png" /> 1.455,9<br />\
    <img src="styles/legend/Padi2024_5_6.png" /> 1.780,6<br />\
    <img src="styles/legend/Padi2024_5_7.png" /> 18,9<br />\
    <img src="styles/legend/Padi2024_5_8.png" /> 190,7<br />\
    <img src="styles/legend/Padi2024_5_9.png" /> 30,6<br />\
    <img src="styles/legend/Padi2024_5_10.png" /> 430,2<br />\
    <img src="styles/legend/Padi2024_5_11.png" /> 434,9<br />\
    <img src="styles/legend/Padi2024_5_12.png" /> 545,6<br />\
    <img src="styles/legend/Padi2024_5_13.png" /> 562,9<br />\
    <img src="styles/legend/Padi2024_5_14.png" /> 670,1<br />\
    <img src="styles/legend/Padi2024_5_15.png" /> 760,8<br />\
    <img src="styles/legend/Padi2024_5_16.png" /> 809,5<br />\
    <img src="styles/legend/Padi2024_5_17.png" /> 82,3<br />\
    <img src="styles/legend/Padi2024_5_18.png" /> 915,3<br />\
    <img src="styles/legend/Padi2024_5_19.png" /> 955,6<br />\
    <img src="styles/legend/Padi2024_5_20.png" /> <br />' });
var format_Padi2023_6 = new ol.format.GeoJSON();
var features_Padi2023_6 = format_Padi2023_6.readFeatures(json_Padi2023_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23890'});
var jsonSource_Padi2023_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Padi2023_6.addFeatures(features_Padi2023_6);
var lyr_Padi2023_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Padi2023_6, 
                style: style_Padi2023_6,
                popuplayertitle: 'Padi 2023',
                interactive: true,
    title: 'Padi 2023<br />\
    <img src="styles/legend/Padi2023_6_0.png" /> 1.075,0<br />\
    <img src="styles/legend/Padi2023_6_1.png" /> 1.085,4<br />\
    <img src="styles/legend/Padi2023_6_2.png" /> 1.180,6<br />\
    <img src="styles/legend/Padi2023_6_3.png" /> 1.225,4<br />\
    <img src="styles/legend/Padi2023_6_4.png" /> 1.325,8<br />\
    <img src="styles/legend/Padi2023_6_5.png" /> 1.395,6<br />\
    <img src="styles/legend/Padi2023_6_6.png" /> 1.500,6<br />\
    <img src="styles/legend/Padi2023_6_7.png" /> 1.845,2<br />\
    <img src="styles/legend/Padi2023_6_8.png" /> 15,1<br />\
    <img src="styles/legend/Padi2023_6_9.png" /> 254,2<br />\
    <img src="styles/legend/Padi2023_6_10.png" /> 27,4<br />\
    <img src="styles/legend/Padi2023_6_11.png" /> 354,0<br />\
    <img src="styles/legend/Padi2023_6_12.png" /> 455,6<br />\
    <img src="styles/legend/Padi2023_6_13.png" /> 580,2<br />\
    <img src="styles/legend/Padi2023_6_14.png" /> 590,4<br />\
    <img src="styles/legend/Padi2023_6_15.png" /> 695,8<br />\
    <img src="styles/legend/Padi2023_6_16.png" /> 790,3<br />\
    <img src="styles/legend/Padi2023_6_17.png" /> 88,6<br />\
    <img src="styles/legend/Padi2023_6_18.png" /> 950,1<br />\
    <img src="styles/legend/Padi2023_6_19.png" /> 980,2<br />\
    <img src="styles/legend/Padi2023_6_20.png" /> <br />' });
var format_Padi2022_7 = new ol.format.GeoJSON();
var features_Padi2022_7 = format_Padi2022_7.readFeatures(json_Padi2022_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23890'});
var jsonSource_Padi2022_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Padi2022_7.addFeatures(features_Padi2022_7);
var lyr_Padi2022_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Padi2022_7, 
                style: style_Padi2022_7,
                popuplayertitle: 'Padi 2022',
                interactive: true,
    title: 'Padi 2022<br />\
    <img src="styles/legend/Padi2022_7_0.png" /> 1.020,5<br />\
    <img src="styles/legend/Padi2022_7_1.png" /> 1.110,2<br />\
    <img src="styles/legend/Padi2022_7_2.png" /> 1.245,3<br />\
    <img src="styles/legend/Padi2022_7_3.png" /> 1.260,7<br />\
    <img src="styles/legend/Padi2022_7_4.png" /> 1.360,5<br />\
    <img src="styles/legend/Padi2022_7_5.png" /> 1.430,2<br />\
    <img src="styles/legend/Padi2022_7_6.png" /> 1.540,8<br />\
    <img src="styles/legend/Padi2022_7_7.png" /> 1.890,5<br />\
    <img src="styles/legend/Padi2022_7_8.png" /> 17,8<br />\
    <img src="styles/legend/Padi2022_7_9.png" /> 19,3<br />\
    <img src="styles/legend/Padi2022_7_10.png" /> 472,6<br />\
    <img src="styles/legend/Padi2022_7_11.png" /> 480,9<br />\
    <img src="styles/legend/Padi2022_7_12.png" /> 519,4<br />\
    <img src="styles/legend/Padi2022_7_13.png" /> 610,8<br />\
    <img src="styles/legend/Padi2022_7_14.png" /> 615,7<br />\
    <img src="styles/legend/Padi2022_7_15.png" /> 720,4<br />\
    <img src="styles/legend/Padi2022_7_16.png" /> 800,6<br />\
    <img src="styles/legend/Padi2022_7_17.png" /> 820,4<br />\
    <img src="styles/legend/Padi2022_7_18.png" /> 95,4<br />\
    <img src="styles/legend/Padi2022_7_19.png" /> 980,6<br />\
    <img src="styles/legend/Padi2022_7_20.png" /> <br />' });

lyr_Jagung2025_0.setVisible(true);lyr_Jagung2024_1.setVisible(true);lyr_Jagung2023_2.setVisible(true);lyr_Jagung2022_3.setVisible(true);lyr_Padi2025_4.setVisible(true);lyr_Padi2024_5.setVisible(true);lyr_Padi2023_6.setVisible(true);lyr_Padi2022_7.setVisible(true);
var layersList = [lyr_Jagung2025_0,lyr_Jagung2024_1,lyr_Jagung2023_2,lyr_Jagung2022_3,lyr_Padi2025_4,lyr_Padi2024_5,lyr_Padi2023_6,lyr_Padi2022_7];
lyr_Jagung2025_0.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'SATUAN': 'SATUAN', 'PADI 2022': 'PADI 2022', 'PADI 2023': 'PADI 2023', 'PADI 2024': 'PADI 2024', 'PADI 2025': 'PADI 2025', 'JAGUNG 2022': 'JAGUNG 2022', 'JAGUNG 2023': 'JAGUNG 2023', 'JAGUNG 2024': 'JAGUNG 2024', 'JAGUNG 2025': 'JAGUNG 2025', });
lyr_Jagung2024_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'SATUAN': 'SATUAN', 'PADI 2022': 'PADI 2022', 'PADI 2023': 'PADI 2023', 'PADI 2024': 'PADI 2024', 'PADI 2025': 'PADI 2025', 'JAGUNG 2022': 'JAGUNG 2022', 'JAGUNG 2023': 'JAGUNG 2023', 'JAGUNG 2024': 'JAGUNG 2024', 'JAGUNG 2025': 'JAGUNG 2025', });
lyr_Jagung2023_2.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'SATUAN': 'SATUAN', 'PADI 2022': 'PADI 2022', 'PADI 2023': 'PADI 2023', 'PADI 2024': 'PADI 2024', 'PADI 2025': 'PADI 2025', 'JAGUNG 2022': 'JAGUNG 2022', 'JAGUNG 2023': 'JAGUNG 2023', 'JAGUNG 2024': 'JAGUNG 2024', 'JAGUNG 2025': 'JAGUNG 2025', });
lyr_Jagung2022_3.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'SATUAN': 'SATUAN', 'PADI 2022': 'PADI 2022', 'PADI 2023': 'PADI 2023', 'PADI 2024': 'PADI 2024', 'PADI 2025': 'PADI 2025', 'JAGUNG 2022': 'JAGUNG 2022', 'JAGUNG 2023': 'JAGUNG 2023', 'JAGUNG 2024': 'JAGUNG 2024', 'JAGUNG 2025': 'JAGUNG 2025', });
lyr_Padi2025_4.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'SATUAN': 'SATUAN', 'PADI 2022': 'PADI 2022', 'PADI 2023': 'PADI 2023', 'PADI 2024': 'PADI 2024', 'PADI 2025': 'PADI 2025', 'JAGUNG 2022': 'JAGUNG 2022', 'JAGUNG 2023': 'JAGUNG 2023', 'JAGUNG 2024': 'JAGUNG 2024', 'JAGUNG 2025': 'JAGUNG 2025', });
lyr_Padi2024_5.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'SATUAN': 'SATUAN', 'PADI 2022': 'PADI 2022', 'PADI 2023': 'PADI 2023', 'PADI 2024': 'PADI 2024', 'PADI 2025': 'PADI 2025', 'JAGUNG 2022': 'JAGUNG 2022', 'JAGUNG 2023': 'JAGUNG 2023', 'JAGUNG 2024': 'JAGUNG 2024', 'JAGUNG 2025': 'JAGUNG 2025', });
lyr_Padi2023_6.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'SATUAN': 'SATUAN', 'PADI 2022': 'PADI 2022', 'PADI 2023': 'PADI 2023', 'PADI 2024': 'PADI 2024', 'PADI 2025': 'PADI 2025', 'JAGUNG 2022': 'JAGUNG 2022', 'JAGUNG 2023': 'JAGUNG 2023', 'JAGUNG 2024': 'JAGUNG 2024', 'JAGUNG 2025': 'JAGUNG 2025', });
lyr_Padi2022_7.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'SATUAN': 'SATUAN', 'PADI 2022': 'PADI 2022', 'PADI 2023': 'PADI 2023', 'PADI 2024': 'PADI 2024', 'PADI 2025': 'PADI 2025', 'JAGUNG 2022': 'JAGUNG 2022', 'JAGUNG 2023': 'JAGUNG 2023', 'JAGUNG 2024': 'JAGUNG 2024', 'JAGUNG 2025': 'JAGUNG 2025', });
lyr_Jagung2025_0.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'SATUAN': 'TextEdit', 'PADI 2022': 'TextEdit', 'PADI 2023': 'TextEdit', 'PADI 2024': 'TextEdit', 'PADI 2025': 'TextEdit', 'JAGUNG 2022': 'TextEdit', 'JAGUNG 2023': 'TextEdit', 'JAGUNG 2024': 'TextEdit', 'JAGUNG 2025': 'TextEdit', });
lyr_Jagung2024_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'SATUAN': 'TextEdit', 'PADI 2022': 'TextEdit', 'PADI 2023': 'TextEdit', 'PADI 2024': 'TextEdit', 'PADI 2025': 'TextEdit', 'JAGUNG 2022': 'TextEdit', 'JAGUNG 2023': 'TextEdit', 'JAGUNG 2024': 'TextEdit', 'JAGUNG 2025': 'TextEdit', });
lyr_Jagung2023_2.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'SATUAN': 'TextEdit', 'PADI 2022': 'TextEdit', 'PADI 2023': 'TextEdit', 'PADI 2024': 'TextEdit', 'PADI 2025': 'TextEdit', 'JAGUNG 2022': 'TextEdit', 'JAGUNG 2023': 'TextEdit', 'JAGUNG 2024': 'TextEdit', 'JAGUNG 2025': 'TextEdit', });
lyr_Jagung2022_3.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'SATUAN': 'TextEdit', 'PADI 2022': 'TextEdit', 'PADI 2023': 'TextEdit', 'PADI 2024': 'TextEdit', 'PADI 2025': 'TextEdit', 'JAGUNG 2022': 'TextEdit', 'JAGUNG 2023': 'TextEdit', 'JAGUNG 2024': 'TextEdit', 'JAGUNG 2025': 'TextEdit', });
lyr_Padi2025_4.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'SATUAN': 'TextEdit', 'PADI 2022': 'TextEdit', 'PADI 2023': 'TextEdit', 'PADI 2024': 'TextEdit', 'PADI 2025': 'TextEdit', 'JAGUNG 2022': 'TextEdit', 'JAGUNG 2023': 'TextEdit', 'JAGUNG 2024': 'TextEdit', 'JAGUNG 2025': 'TextEdit', });
lyr_Padi2024_5.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'SATUAN': 'TextEdit', 'PADI 2022': 'TextEdit', 'PADI 2023': 'TextEdit', 'PADI 2024': 'TextEdit', 'PADI 2025': 'TextEdit', 'JAGUNG 2022': 'TextEdit', 'JAGUNG 2023': 'TextEdit', 'JAGUNG 2024': 'TextEdit', 'JAGUNG 2025': 'TextEdit', });
lyr_Padi2023_6.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'SATUAN': 'TextEdit', 'PADI 2022': 'TextEdit', 'PADI 2023': 'TextEdit', 'PADI 2024': 'TextEdit', 'PADI 2025': 'TextEdit', 'JAGUNG 2022': 'TextEdit', 'JAGUNG 2023': 'TextEdit', 'JAGUNG 2024': 'TextEdit', 'JAGUNG 2025': 'TextEdit', });
lyr_Padi2022_7.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'SATUAN': 'TextEdit', 'PADI 2022': 'TextEdit', 'PADI 2023': 'TextEdit', 'PADI 2024': 'TextEdit', 'PADI 2025': 'TextEdit', 'JAGUNG 2022': 'TextEdit', 'JAGUNG 2023': 'TextEdit', 'JAGUNG 2024': 'TextEdit', 'JAGUNG 2025': 'TextEdit', });
lyr_Jagung2025_0.set('fieldLabels', {'KDPPUM': 'hidden field', 'NAMOBJ': 'header label - visible with data', 'REMARK': 'hidden field', 'KDPBPS': 'hidden field', 'FCODE': 'hidden field', 'LUASWH': 'hidden field', 'UUPP': 'hidden field', 'SRS_ID': 'hidden field', 'LCODE': 'hidden field', 'METADATA': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDBBPS': 'hidden field', 'KDBPUM': 'hidden field', 'WADMKD': 'hidden field', 'WIADKD': 'hidden field', 'WADMKC': 'hidden field', 'WIADKC': 'hidden field', 'WADMKK': 'hidden field', 'WIADKK': 'hidden field', 'WADMPR': 'hidden field', 'WIADPR': 'hidden field', 'TIPADM': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'SATUAN': 'hidden field', 'PADI 2022': 'hidden field', 'PADI 2023': 'hidden field', 'PADI 2024': 'hidden field', 'PADI 2025': 'hidden field', 'JAGUNG 2022': 'hidden field', 'JAGUNG 2023': 'hidden field', 'JAGUNG 2024': 'hidden field', 'JAGUNG 2025': 'header label - visible with data', });
lyr_Jagung2024_1.set('fieldLabels', {'KDPPUM': 'hidden field', 'NAMOBJ': 'header label - visible with data', 'REMARK': 'hidden field', 'KDPBPS': 'hidden field', 'FCODE': 'hidden field', 'LUASWH': 'hidden field', 'UUPP': 'hidden field', 'SRS_ID': 'hidden field', 'LCODE': 'hidden field', 'METADATA': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDBBPS': 'hidden field', 'KDBPUM': 'hidden field', 'WADMKD': 'hidden field', 'WIADKD': 'hidden field', 'WADMKC': 'hidden field', 'WIADKC': 'hidden field', 'WADMKK': 'hidden field', 'WIADKK': 'hidden field', 'WADMPR': 'hidden field', 'WIADPR': 'hidden field', 'TIPADM': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'SATUAN': 'hidden field', 'PADI 2022': 'hidden field', 'PADI 2023': 'hidden field', 'PADI 2024': 'hidden field', 'PADI 2025': 'hidden field', 'JAGUNG 2022': 'hidden field', 'JAGUNG 2023': 'hidden field', 'JAGUNG 2024': 'header label - visible with data', 'JAGUNG 2025': 'hidden field', });
lyr_Jagung2023_2.set('fieldLabels', {'KDPPUM': 'hidden field', 'NAMOBJ': 'header label - visible with data', 'REMARK': 'hidden field', 'KDPBPS': 'hidden field', 'FCODE': 'hidden field', 'LUASWH': 'hidden field', 'UUPP': 'hidden field', 'SRS_ID': 'hidden field', 'LCODE': 'hidden field', 'METADATA': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDBBPS': 'hidden field', 'KDBPUM': 'hidden field', 'WADMKD': 'hidden field', 'WIADKD': 'hidden field', 'WADMKC': 'hidden field', 'WIADKC': 'hidden field', 'WADMKK': 'hidden field', 'WIADKK': 'hidden field', 'WADMPR': 'hidden field', 'WIADPR': 'hidden field', 'TIPADM': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'SATUAN': 'hidden field', 'PADI 2022': 'hidden field', 'PADI 2023': 'hidden field', 'PADI 2024': 'hidden field', 'PADI 2025': 'hidden field', 'JAGUNG 2022': 'hidden field', 'JAGUNG 2023': 'header label - visible with data', 'JAGUNG 2024': 'hidden field', 'JAGUNG 2025': 'hidden field', });
lyr_Jagung2022_3.set('fieldLabels', {'KDPPUM': 'hidden field', 'NAMOBJ': 'header label - visible with data', 'REMARK': 'hidden field', 'KDPBPS': 'hidden field', 'FCODE': 'hidden field', 'LUASWH': 'hidden field', 'UUPP': 'hidden field', 'SRS_ID': 'hidden field', 'LCODE': 'hidden field', 'METADATA': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDBBPS': 'hidden field', 'KDBPUM': 'hidden field', 'WADMKD': 'hidden field', 'WIADKD': 'hidden field', 'WADMKC': 'hidden field', 'WIADKC': 'hidden field', 'WADMKK': 'hidden field', 'WIADKK': 'hidden field', 'WADMPR': 'hidden field', 'WIADPR': 'hidden field', 'TIPADM': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'SATUAN': 'hidden field', 'PADI 2022': 'hidden field', 'PADI 2023': 'hidden field', 'PADI 2024': 'hidden field', 'PADI 2025': 'hidden field', 'JAGUNG 2022': 'header label - visible with data', 'JAGUNG 2023': 'hidden field', 'JAGUNG 2024': 'hidden field', 'JAGUNG 2025': 'hidden field', });
lyr_Padi2025_4.set('fieldLabels', {'KDPPUM': 'hidden field', 'NAMOBJ': 'header label - visible with data', 'REMARK': 'hidden field', 'KDPBPS': 'hidden field', 'FCODE': 'hidden field', 'LUASWH': 'hidden field', 'UUPP': 'hidden field', 'SRS_ID': 'hidden field', 'LCODE': 'hidden field', 'METADATA': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDBBPS': 'hidden field', 'KDBPUM': 'hidden field', 'WADMKD': 'hidden field', 'WIADKD': 'hidden field', 'WADMKC': 'hidden field', 'WIADKC': 'hidden field', 'WADMKK': 'hidden field', 'WIADKK': 'hidden field', 'WADMPR': 'hidden field', 'WIADPR': 'hidden field', 'TIPADM': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'SATUAN': 'hidden field', 'PADI 2022': 'hidden field', 'PADI 2023': 'hidden field', 'PADI 2024': 'hidden field', 'PADI 2025': 'header label - visible with data', 'JAGUNG 2022': 'hidden field', 'JAGUNG 2023': 'hidden field', 'JAGUNG 2024': 'hidden field', 'JAGUNG 2025': 'hidden field', });
lyr_Padi2024_5.set('fieldLabels', {'KDPPUM': 'hidden field', 'NAMOBJ': 'header label - visible with data', 'REMARK': 'hidden field', 'KDPBPS': 'hidden field', 'FCODE': 'hidden field', 'LUASWH': 'hidden field', 'UUPP': 'hidden field', 'SRS_ID': 'hidden field', 'LCODE': 'hidden field', 'METADATA': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDBBPS': 'hidden field', 'KDBPUM': 'hidden field', 'WADMKD': 'hidden field', 'WIADKD': 'hidden field', 'WADMKC': 'hidden field', 'WIADKC': 'hidden field', 'WADMKK': 'hidden field', 'WIADKK': 'hidden field', 'WADMPR': 'hidden field', 'WIADPR': 'hidden field', 'TIPADM': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'SATUAN': 'hidden field', 'PADI 2022': 'hidden field', 'PADI 2023': 'hidden field', 'PADI 2024': 'header label - visible with data', 'PADI 2025': 'hidden field', 'JAGUNG 2022': 'hidden field', 'JAGUNG 2023': 'hidden field', 'JAGUNG 2024': 'hidden field', 'JAGUNG 2025': 'hidden field', });
lyr_Padi2023_6.set('fieldLabels', {'KDPPUM': 'hidden field', 'NAMOBJ': 'header label - always visible', 'REMARK': 'hidden field', 'KDPBPS': 'hidden field', 'FCODE': 'hidden field', 'LUASWH': 'hidden field', 'UUPP': 'hidden field', 'SRS_ID': 'hidden field', 'LCODE': 'hidden field', 'METADATA': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDBBPS': 'hidden field', 'KDBPUM': 'hidden field', 'WADMKD': 'hidden field', 'WIADKD': 'hidden field', 'WADMKC': 'hidden field', 'WIADKC': 'hidden field', 'WADMKK': 'hidden field', 'WIADKK': 'hidden field', 'WADMPR': 'hidden field', 'WIADPR': 'hidden field', 'TIPADM': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'SATUAN': 'hidden field', 'PADI 2022': 'hidden field', 'PADI 2023': 'header label - visible with data', 'PADI 2024': 'hidden field', 'PADI 2025': 'hidden field', 'JAGUNG 2022': 'hidden field', 'JAGUNG 2023': 'hidden field', 'JAGUNG 2024': 'hidden field', 'JAGUNG 2025': 'hidden field', });
lyr_Padi2022_7.set('fieldLabels', {'KDPPUM': 'hidden field', 'NAMOBJ': 'header label - visible with data', 'REMARK': 'hidden field', 'KDPBPS': 'hidden field', 'FCODE': 'hidden field', 'LUASWH': 'hidden field', 'UUPP': 'hidden field', 'SRS_ID': 'hidden field', 'LCODE': 'hidden field', 'METADATA': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDBBPS': 'hidden field', 'KDBPUM': 'hidden field', 'WADMKD': 'hidden field', 'WIADKD': 'hidden field', 'WADMKC': 'hidden field', 'WIADKC': 'hidden field', 'WADMKK': 'hidden field', 'WIADKK': 'hidden field', 'WADMPR': 'hidden field', 'WIADPR': 'hidden field', 'TIPADM': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', 'SATUAN': 'hidden field', 'PADI 2022': 'header label - visible with data', 'PADI 2023': 'hidden field', 'PADI 2024': 'hidden field', 'PADI 2025': 'hidden field', 'JAGUNG 2022': 'hidden field', 'JAGUNG 2023': 'hidden field', 'JAGUNG 2024': 'hidden field', 'JAGUNG 2025': 'hidden field', });
lyr_Padi2022_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});