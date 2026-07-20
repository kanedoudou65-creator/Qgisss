var wms_layers = [];


        var lyr_WazeWorld_0 = new ol.layer.Tile({
            'title': 'Waze (World)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://worldtiles3.waze.com/tiles/{z}/{x}/{y}.png'
            })
        });
var format_Zonedechalandise_1 = new ol.format.GeoJSON();
var features_Zonedechalandise_1 = format_Zonedechalandise_1.readFeatures(json_Zonedechalandise_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zonedechalandise_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zonedechalandise_1.addFeatures(features_Zonedechalandise_1);
var lyr_Zonedechalandise_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zonedechalandise_1, 
                style: style_Zonedechalandise_1,
                popuplayertitle: 'Zone de chalandise',
                interactive: true,
    title: 'Zone de chalandise<br />\
    <img src="styles/legend/Zonedechalandise_1_0.png" /> 3 min<br />\
    <img src="styles/legend/Zonedechalandise_1_1.png" /> 6 min<br />\
    <img src="styles/legend/Zonedechalandise_1_2.png" /> 9 min<br />' });
var format_ALMLimite_2 = new ol.format.GeoJSON();
var features_ALMLimite_2 = format_ALMLimite_2.readFeatures(json_ALMLimite_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ALMLimite_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ALMLimite_2.addFeatures(features_ALMLimite_2);
var lyr_ALMLimite_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ALMLimite_2, 
                style: style_ALMLimite_2,
                popuplayertitle: 'ALM Limite',
                interactive: true,
                title: '<img src="styles/legend/ALMLimite_2.png" /> ALM Limite'
            });
var format_CentreCommercial_3 = new ol.format.GeoJSON();
var features_CentreCommercial_3 = format_CentreCommercial_3.readFeatures(json_CentreCommercial_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CentreCommercial_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CentreCommercial_3.addFeatures(features_CentreCommercial_3);
cluster_CentreCommercial_3 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_CentreCommercial_3
});
var lyr_CentreCommercial_3 = new ol.layer.Vector({
                declutter: false,
                source:cluster_CentreCommercial_3, 
                style: style_CentreCommercial_3,
                popuplayertitle: 'Centre Commercial',
                interactive: true,
    title: 'Centre Commercial<br />\
    <img src="styles/legend/CentreCommercial_3_0.png" /> Atoll<br />\
    <img src="styles/legend/CentreCommercial_3_1.png" /> Espace Anjou<br />' });

lyr_WazeWorld_0.setVisible(true);lyr_Zonedechalandise_1.setVisible(true);lyr_ALMLimite_2.setVisible(true);lyr_CentreCommercial_3.setVisible(true);
var layersList = [lyr_WazeWorld_0,lyr_Zonedechalandise_1,lyr_ALMLimite_2,lyr_CentreCommercial_3];
lyr_Zonedechalandise_1.set('fieldAliases', {'id': 'id', 'CENTER_LON': 'CENTER_LON', 'CENTER_LAT': 'CENTER_LAT', 'AA_MINS': 'AA_MINS', 'AA_MODE': 'AA_MODE', 'TOTAL_POP': 'TOTAL_POP', });
lyr_ALMLimite_2.set('fieldAliases', {});
lyr_CentreCommercial_3.set('fieldAliases', {'id': 'id', 'type': 'type', });
lyr_Zonedechalandise_1.set('fieldImages', {'id': 'TextEdit', 'CENTER_LON': 'TextEdit', 'CENTER_LAT': 'TextEdit', 'AA_MINS': 'Range', 'AA_MODE': 'TextEdit', 'TOTAL_POP': 'TextEdit', });
lyr_ALMLimite_2.set('fieldImages', {});
lyr_CentreCommercial_3.set('fieldImages', {'id': 'TextEdit', 'type': 'TextEdit', });
lyr_Zonedechalandise_1.set('fieldLabels', {'id': 'no label', 'CENTER_LON': 'no label', 'CENTER_LAT': 'no label', 'AA_MINS': 'no label', 'AA_MODE': 'no label', 'TOTAL_POP': 'no label', });
lyr_ALMLimite_2.set('fieldLabels', {});
lyr_CentreCommercial_3.set('fieldLabels', {'id': 'no label', 'type': 'no label', });
lyr_CentreCommercial_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});