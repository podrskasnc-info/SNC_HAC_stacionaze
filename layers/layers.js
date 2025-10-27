var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_C114_1 = new ol.format.GeoJSON();
var features_C114_1 = format_C114_1.readFeatures(json_C114_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_C114_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_C114_1.addFeatures(features_C114_1);
var lyr_C114_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_C114_1, 
                style: style_C114_1,
                popuplayertitle: 'C114',
                interactive: true,
    title: 'C114<br />\
    <img src="styles/legend/C114_1_0.png" /> A1<br />\
    <img src="styles/legend/C114_1_1.png" /> A10<br />\
    <img src="styles/legend/C114_1_2.png" /> A11<br />\
    <img src="styles/legend/C114_1_3.png" /> A2<br />\
    <img src="styles/legend/C114_1_4.png" /> A3<br />\
    <img src="styles/legend/C114_1_5.png" /> A4<br />\
    <img src="styles/legend/C114_1_6.png" /> A5<br />\
    <img src="styles/legend/C114_1_7.png" /> A6<br />\
    <img src="styles/legend/C114_1_8.png" /> A7<br />\
    <img src="styles/legend/C114_1_9.png" /> Smjer Rupa<br />\
    <img src="styles/legend/C114_1_10.png" /> Smjer Šmrika<br />\
    <img src="styles/legend/C114_1_11.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_C114_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_C114_1];
lyr_C114_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'tip': 'tip', 'podtip': 'podtip', 'opis': 'opis', 'pravac': 'pravac', });
lyr_C114_1.set('fieldImages', {'OBJECTID': 'Range', 'tip': 'TextEdit', 'podtip': 'TextEdit', 'opis': 'TextEdit', 'pravac': 'TextEdit', });
lyr_C114_1.set('fieldLabels', {'OBJECTID': 'no label', 'tip': 'inline label - visible with data', 'podtip': 'no label', 'opis': 'inline label - visible with data', 'pravac': 'inline label - visible with data', });
lyr_C114_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});