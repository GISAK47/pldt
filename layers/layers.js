ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:9210").setExtent([591402.418081, 1188476.585058, 621218.104511, 1208329.047900]);
var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 0.500000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 0.500000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Phnloithtrcspnhp_2 = new ol.format.GeoJSON();
var features_Phnloithtrcspnhp_2 = format_Phnloithtrcspnhp_2.readFeatures(json_Phnloithtrcspnhp_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9210'});
var jsonSource_Phnloithtrcspnhp_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Phnloithtrcspnhp_2.addFeatures(features_Phnloithtrcspnhp_2);
var lyr_Phnloithtrcspnhp_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Phnloithtrcspnhp_2, 
                style: style_Phnloithtrcspnhp_2,
                popuplayertitle: 'Phân loại đô thị trước sáp nhập',
                interactive: true,
    title: 'Phân loại đô thị trước sáp nhập<br />\
    <img src="styles/legend/Phnloithtrcspnhp_2_0.png" /> Loại đặc biệt<br />\
    <img src="styles/legend/Phnloithtrcspnhp_2_1.png" /> Loại I<br />\
    <img src="styles/legend/Phnloithtrcspnhp_2_2.png" /> Loại II<br />\
    <img src="styles/legend/Phnloithtrcspnhp_2_3.png" /> Loại III<br />\
    <img src="styles/legend/Phnloithtrcspnhp_2_4.png" /> Không xác định<br />' });
var format_Phnloithsauspnhp_3 = new ol.format.GeoJSON();
var features_Phnloithsauspnhp_3 = format_Phnloithsauspnhp_3.readFeatures(json_Phnloithsauspnhp_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9210'});
var jsonSource_Phnloithsauspnhp_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Phnloithsauspnhp_3.addFeatures(features_Phnloithsauspnhp_3);
var lyr_Phnloithsauspnhp_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Phnloithsauspnhp_3, 
                style: style_Phnloithsauspnhp_3,
                popuplayertitle: 'Phân loại đô thị sau sáp nhập',
                interactive: true,
    title: 'Phân loại đô thị sau sáp nhập<br />\
    <img src="styles/legend/Phnloithsauspnhp_3_0.png" /> Loại II<br />\
    <img src="styles/legend/Phnloithsauspnhp_3_1.png" /> Loại III<br />' });

lyr_GoogleMaps_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_Phnloithtrcspnhp_2.setVisible(true);lyr_Phnloithsauspnhp_3.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_GoogleSatellite_1,lyr_Phnloithtrcspnhp_2,lyr_Phnloithsauspnhp_3];
lyr_Phnloithtrcspnhp_2.set('fieldAliases', {'QuanHuyen': 'QuanHuyen', 'GhiChu': 'GhiChu', 'CapDoThi': 'CapDoThi', });
lyr_Phnloithsauspnhp_3.set('fieldAliases', {'SoKyHieu': 'SoKyHieu', 'TenDVHC': 'TenDVHC', 'DTKm2_356C': 'DTKm2_356C', 'DS_356CP': 'DS_356CP', 'ViTriCu': 'ViTriCu', 'TenHuyenCu': 'TenHuyenCu', 'TenTinhCu': 'TenTinhCu', 'CapDoThi': 'CapDoThi', });
lyr_Phnloithtrcspnhp_2.set('fieldImages', {'QuanHuyen': 'TextEdit', 'GhiChu': 'TextEdit', 'CapDoThi': 'TextEdit', });
lyr_Phnloithsauspnhp_3.set('fieldImages', {'SoKyHieu': 'TextEdit', 'TenDVHC': 'TextEdit', 'DTKm2_356C': 'TextEdit', 'DS_356CP': 'TextEdit', 'ViTriCu': 'TextEdit', 'TenHuyenCu': 'TextEdit', 'TenTinhCu': 'TextEdit', 'CapDoThi': 'TextEdit', });
lyr_Phnloithtrcspnhp_2.set('fieldLabels', {'QuanHuyen': 'inline label - always visible', 'GhiChu': 'inline label - always visible', 'CapDoThi': 'inline label - always visible', });
lyr_Phnloithsauspnhp_3.set('fieldLabels', {'SoKyHieu': 'inline label - always visible', 'TenDVHC': 'inline label - always visible', 'DTKm2_356C': 'inline label - always visible', 'DS_356CP': 'inline label - always visible', 'ViTriCu': 'inline label - always visible', 'TenHuyenCu': 'inline label - always visible', 'TenTinhCu': 'inline label - always visible', 'CapDoThi': 'inline label - always visible', });
lyr_Phnloithsauspnhp_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});