let map;
function obtenerUbicacion() {
    
    if (!navigator.geolocation) {
        alert("Tu navegador no soporta geolocalización");
        return;
    }

    navigator.geolocation.getCurrentPosition(function(position) {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        //Mapa con la ubicacion
        map = L.map('mapa').setView([lat, lon], 14);

        

        // Openstreetmap
        var osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        });
        
        var osmHOT = L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors, Tiles style by Humanitarian OpenStreetMap Team hosted by OpenStreetMap France'
        });

        var cyclOSM = L.tileLayer( 'https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        });

        var topo = L.tileLayer( 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenTopoMap contributors'
        });
        var shortbread = L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; Stadia Maps'
        });
        osm.addTo(map);

        googleStreets = L.tileLayer('http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',{
            maxZoom: 20,
            subdomains:['mt0','mt1','mt2','mt3']
        });
 // Satelite Layer
        googleSat = L.tileLayer('http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',{
            maxZoom: 20,
            subdomains:['mt0','mt1','mt2','mt3']
    });
        L.Control.geocoder().addTo(map);

       var Abarrotes = L.layerGroup();
       var Baratas = L.layerGroup();
       var MateriasPrimas = L.layerGroup();
       var Mercados = L.layerGroup();
       var Supermercados= L.layerGroup();
       var Tianguis = L.layerGroup();
       var TiendasDepartamentales = L.layerGroup();


        
        var purpleicon = L.icon({
        iconUrl: "static/Imagenes/location.png",
        iconSize:     [18, 18], // size of the icon
        iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
        popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
 });
       var rojoicon = L.icon({
        iconUrl: "static/Imagenes/baratas.png",
         iconSize: [25, 35],
        iconAnchor: [12, 35],
        popupAnchor: [0, -35]
    });
        var verdeicon = L.icon({
        iconUrl: "static/Imagenes/supermercados.png",
         iconSize: [25, 35],    
        iconAnchor: [12, 35],
        popupAnchor: [0, -35]
    });
    var amariicon = L.icon({
        iconUrl: "static/Imagenes/departamental.png",
         iconSize: [25, 35],
        iconAnchor: [12, 35],
        popupAnchor: [0, -35]
    });
    var negroicon = L.icon({
        iconUrl: "static/Imagenes/mercados.png",
         iconSize: [25, 35],
        iconAnchor: [12, 35],
        popupAnchor: [0, -35]
    });
    var moradoicon = L.icon({
        iconUrl: "static/Imagenes/tianguis.png",
         iconSize: [25, 35],
        iconAnchor: [12, 35],
        popupAnchor: [0, -35]
    });
        var LeafIcon = L.Icon.extend({
        options: {
        iconSize: [25, 35],
        iconAnchor: [12, 35],
        popupAnchor: [0, -35]
    }
});
 
    var verdeicon = new LeafIcon({iconUrl: "static/Imagenes/supermercados.png"});
    var amariicon = new LeafIcon({iconUrl: "static/Imagenes/departamental.png"});
    var rojoicon = new LeafIcon({iconUrl: "static/Imagenes/baratas.png"});
    var negroicon = new LeafIcon({iconUrl: "static/Imagenes/mercados.png"});
    var tuIcon = new LeafIcon ({iconUrl: "static/Imagenes/alfiler.png"});
    var purpleicon = new LeafIcon ({iconUrl: "static/Imagenes/location.png"});
    var moradoicon = new LeafIcon ({iconUrl: "static/Imagenes/tianguis.png"});
 
        // Leyenda y/o simbologia
            var legend = L.control({position: 'bottomright'});
            legend.onAdd = function (map) {
                var div = L.DomUtil.create('div', 'info legend');
                div.innerHTML += '<i style="background: url(static/Imagenes/alfiler.png) no-repeat center center; background-size: contain; width: 18px; height: 18px; display: inline-block;"></i> Tu ubicación<br>';
                div.innerHTML += '<i style="background: url(static/Imagenes/supermercados.png) no-repeat center center; background-size: contain; width: 18px; height: 18px; display: inline-block;"></i> Supermercados<br>';
                div.innerHTML += '<i style="background: url(static/Imagenes/location.png) no-repeat center center; background-size: contain; width: 18px; height: 18px; display: inline-block;"></i> Materias primas<br>';
                div.innerHTML += '<i style="background: url(static/Imagenes/baratas.png) no-repeat center center; background-size: contain; width: 18px; height: 18px; display: inline-block;"></i> Baratas<br>';
                div.innerHTML += '<i style="background: url(static/Imagenes/departamental.png) no-repeat center center; background-size: contain; width: 18px; height: 18px; display: inline-block;"></i> Tiendas departamentales<br>';
                div.innerHTML += '<i style="background: url(static/Imagenes/mercados.png) no-repeat center center; background-size: contain; width: 18px; height: 18px; display: inline-block;"></i> Mercados<br>';
                div.innerHTML += '<i style="background: url(static/Imagenes/tianguis.png) no-repeat center center; background-size: contain; width: 18px; height: 18px; display: inline-block;"></i> Tianguis<br>';

                return div;
            };
            legend.addTo(map);
    //Layer Groups
        //Marcadores

            // --Tu ubicación
        var tuUbicacion = L.marker([lat, lon], {icon: tuIcon}).addTo(map).bindPopup("Tu ubicación actual").openPopup();

              //--Tepeji
        var tianguis = L.marker([19.905151, -99.336276], {icon: moradoicon}).addTo(Tianguis).bindPopup("<h1>Tianguis de los Lunes</h1> <p>Dirección: Calle 5 de Mayo, Tepeji del Río, Hidalgo</p><p>Horario: Lunes de 8:00 a 14:00</p><p>Productos: Frutas, verduras, pescado, carne y todo tipo de ingredientes.</p> <img src='static/Imagenes/tianguis.jpg' width='300' height='150'>");
        var soriana = L.marker([19.902287, -99.336480], {icon: verdeicon}).addTo(Supermercados).bindPopup("<h1>Mega Soriana</h1> <p>Dirección: Antigua, Autopista Querétaro - México 41, 42850 Tepeji del Río de Ocampo, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Mega Soriana T.jpg' width='300' height='150'>");
        var bodegaAurrera = L.marker([19.900092, -99.343405], {icon: verdeicon}).addTo(Supermercados).bindPopup("<h1>Bodega Aurrera</h1> <p>Dirección: Av. Melchor Ocampo 46, San Francisco 2da, 42854 Tepeji del Río de Ocampo, Hgo.</p><p>Horario: Lunes a Domingo de 07:30 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/bodegaaurrera.jpg' width='300' height='150'>");
        var waldos = L.marker([19.903541302228295, -99.33784034052084], {icon: verdeicon}).addTo(Supermercados).bindPopup("<h1>Waldos</h1> <p>Dirección: Antigua, Autopista Querétaro - México N°41, 42850 Tepeji del Río de Ocampo, Hgo.</p><p>Horario: Lunes a Domingo de 09:00 a 21:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/waldos.jpg' width='300' height='150'>");
        var mercadoMunicipal = L.marker([19.905089, -99.339918], {icon: negroicon}).addTo(Mercados).bindPopup("<h1>Mercado Municipal de Tepeji</h1> <p>Dirección: Rev Mexicana 7-14, El Edén, 42853 Tepeji del Río de Ocampo, Hgo.</p><p>Horario: Lunes a Domingo de 8:00 a 17:30</p><p>Productos: Frutas, verduras, pescado, carne y todo tipo de ingredientes.</p> <img src='static/Imagenes/mercadomunicipal.jpg' width='300' height='150'>");
        var distribuidoraHuevo = L.marker([19.904984173386257, -99.33766567636701]).addTo(Abarrotes).bindPopup("<h1>Distribuidora de huevo</h1> <p>Dirección: 42854, El Edén, 42854 Tepeji del Río de Ocampo, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 19:00</p><p>Productos: Distribuidora de huevo para negocios y particulares.</p> <img src='static/Imagenes/distribuidorasanjuan.jpg' width='300' height='150'>");
        var abarrotesSuperMart = L.marker([19.90456187083711, -99.33779043578484]).addTo(Abarrotes).bindPopup("<h1>Abarrotes Super Mart</h1> <p>Dirección: Rev Mexicana 38, El Edén, 42853 Tepeji del Río de Ocampo, Hgo.</p><p>Horario: Lunes a Domingo de 10:30 a 20:30</p><p>Productos:  Lacteos, , productos de limpieza, aceites y más.</p> <img src='static/Imagenes/supersmart.png' width='300' height='150'>");
        var tiendas3B = L.marker([19.905595676563326, -99.33936272033228], {icon: rojoicon}).addTo(Baratas).bindPopup("<h1>Tiendas 3B</h1> <p>Dirección: Nardo 6, El Edén, 42854 Tepeji del Río de Ocampo, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 21:30</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/3b.png' width='300' height='150'>");
        var tiendas3B2 = L.marker([19.910369768183166, -99.33907214308898], {icon: rojoicon}).addTo(Baratas).bindPopup("<h1>Tiendas 3B</h1> <p>Dirección: San Mateo 1ra, 42853 Tepeji, Hidalgo</p><p>Horario: Lunes a Domingo de 08:00 a 21:30</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/3b2.png' width='300' height='150'>");
        var burroking = L.marker([19.90784496354994, -99.33952006243248], {icon: purpleicon}).addTo(MateriasPrimas).bindPopup("<h1>Burro King</h1> <p>Dirección: A, 42854, Av. Melchor Ocampo 38, El Edén, 42850 Tepeji del Río de Ocampo,  Hgo。</ p>< p > Horario: Lunes a Domingo de 08:00 18:00 </ p > < p > Productos, Harinas, levaduras, azúcar, manteca y más ingredientes para panadería.</p> <img src = 'static/Imagenes/burroking.png' width = '300' height = '150' > ");
        var acasavargas = L.marker([19.894952884401306, -99.33795069283343], {icon: verdeicon}).addTo(Supermercados).bindPopup("Abarrotes Casa Vargas")
        var coppel = L.marker([19.904904412761585, -99.33969584709], {icon: amariicon}).addTo(TiendasDepartamentales).bindPopup("<h1>Coppel</h1> <p>Dirección: Revolución Mexicana 24, entre Av. Melchor Ocampo y Nardo, San Mateo 1ra, 42853 Tepeji del Río de Ocampo, Hgo.</p><p>Horario: Lunes a Domingo de 10:00 a 20:00</p><p>Productos: Ropa, calzado, muebles, electrodomésticos y más.</p> <img src='static/Imagenes/coppel.png' width='300' height='150'>");
        var elektra = L.marker([19.90613512986442, -99.3406614422975], {icon: amariicon}).addTo(TiendasDepartamentales).bindPopup("<h1>Elektra</h1> <p>Dirección: Av. Melchor Ocampo 702, Noxtongo 2da, 42884 Tepeji del Río de Ocampo, Hgo.</p><p>Horario: Lunes a Domingo de 09:30 a 20:00</p><p>Productos: Electrodomésticos, muebles, celulares, motocicletas y más.</p> <img src='static/Imagenes/elektra.png' width='300' height='150'>");
        var ahanna = L.marker([19.902500, -99.338500]).addTo(Abarrotes).bindPopup("Abarrotes Hanna")
        var lcasapanadero = L.marker([19.906016525735073, -99.33953100031647], {icon: purpleicon}).addTo(MateriasPrimas).bindPopup("<h1>La Casa del Panadero</h1> <p>Dirección: Calle Nardo 9, El Edén, 42854 Tepeji de Ocampo, Hidalgo.</p><p>Horario: Lunes a Domingo de 08:00 a 18:00</p><p>Productos: Harinas, levaduras, azúcar, manteca y más ingredientes para panadería.</p> <img src='static/Imagenes/casadelpanadero.png' width='300' height='150'>");
        var lacasadelgallo = L.marker([19.908754245550774, -99.34596833544634], {icon: purpleicon}).addTo(MateriasPrimas).bindPopup("<h1>Distribuidora de huevo organico</h1> <p>Dirección: Michoacán, Noxtongo 1ra, 42855 Tepeji del Río de Ocampo, Hgo.</p><p>Horario: Lunes a Sabado de 09:00 a 15:00</p><p>Productos: Huevos orgánicos.</p> <img src='static/Imagenes/gallo.png' width='300' height='150'>");

           //--Tula
        var walmartTula = L.marker([19.841982232708997, -99.23806531571614], {icon: verdeicon}).addTo(Supermercados).bindPopup("Walmart")
        var coppelTula= L.marker([20.062258881753923, -99.33326082431698], {icon: verdeicon}).addTo(Supermercados).bindPopup("Coppel")
        var anfora = L.marker([20.05761984328942, -99.32699475372208]).addTo(MateriasPrimas).bindPopup("<h1>Almacenes Ánfora</h1> <p>Dirección: Eventos Tlaloc Garden, Osa Menor 148, Villas del Salitre, San Pedro Alpuyeca, 42803 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Anfora T.jpg' width='300' height='150'>");
        var sorianaTula = L.marker([20.05877, -99.33368], {icon: verdeicon}).addTo(Supermercados).bindPopup("<h1>Soriana</h1> <p>Dirección: Av. Reforma 123, Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Soriana T.jpg' width='300' height='150'>");
        var sorianaTula2 = L.marker([20.05946338527167, -99.33393148448874], {icon: verdeicon}).addTo(Supermercados).bindPopup("<h1>Soriana</h1> <p>Dirección: Blvd. Tula-Iturbe esq, C. Tulipanes #118, Villas del Salitre, 42808 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Soriana T.jpg' width='300' height='150'>");
        var bodegaAurreraTula = L.marker([20.05591, -99.33778]).addTo(Mercados).bindPopup("<h1>Bodega Aurrera</h1> <p>Dirección: Av. Reforma 123, Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Bodega Aurrera T.jpg' width='300' height='150'>");
        var supertiendas3b = L.marker([20.05420924338812, -99.344303142858], {icon: rojoicon}).addTo(Baratas).bindPopup("<h1>Super Tiendas 3B</h1> <p>Dirección: HGO 17 6a, Centro, 42807 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 06:30 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Super Tiendas 3B T.jpg' width='300' height='150'>");
        var tiendas3bTula = L.marker([20.05364349221365, -99.34846023350454], {icon: rojoicon}).addTo(Baratas).bindPopup("<h1>Tiendas 3B</h1> <p>Dirección: Gral. Pedro Maria Anaya 305, Barrio Alto 2da Secc, 42807 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Tiendas 3B T.jpg' width='300' height='150'>");
        var tiendas3bTula2 = L.marker([20.049208947703683, -99.34738734994065], {icon: rojoicon}).addTo(Baratas).bindPopup("<h1>Tiendas 3B</h1> <p>Dirección: Pipila 716, Barrio Alto 2da Secc, 42807 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Tiendas 3B T.jpg' width='300' height='150'>");
        var tiendas3bTula3 = L.marker([20.055429390375483, -99.34262371971789], {icon: rojoicon}).addTo(Baratas).bindPopup("<h1>Tiendas 3B</h1> <p>Dirección: Hidalgo 16, Centro, 42800 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 07:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Tiendas 3B T.jpg' width='300' height='150'>");
        var tiendas3bTula4 = L.marker([20.05768341400836, -99.342289399388], {icon: rojoicon}).addTo(Baratas).bindPopup("<h1>Tiendas 3B</h1> <p>Dirección: H Colegio Militar 300, Centro, 42800 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 07:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Tiendas 3B T.jpg' width='300' height='150'>");
        var tiendas3bTula5 = L.marker([20.0550452052538, -99.3391763297996], {icon: rojoicon}).addTo(Baratas).bindPopup("<h1>Tiendas 3B</h1> <p>Dirección: Calz Melchor Ocampo 5, Centro, 42800 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 21:30</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Tiendas 3B T.jpg' width='300' height='150'>");
        var tiendas3bTula6 = L.marker([20.05936803016197, -99.33007398523328], {icon: rojoicon}).addTo(Baratas).bindPopup("<h1>Tiendas 3B</h1> <p>Dirección: Claveles 245, Villas del Salitre, El Salitre, 42808 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 07:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Tiendas 3B T.jpg' width='300' height='150'>");
        var tiendas3bTula7 = L.marker([20.02528123043361, -99.34292848095154], {icon: rojoicon}).addTo(Baratas).bindPopup("<h1>Tiendas 3B</h1> <p>Dirección: Hidalgo 17, El Carmen, 42830 San Marcos, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 19:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/Tiendas 3B T.jpg' width='300' height='150'>");
        var arlequin = L.marker([20.058827683586433, -99.34063135127803], {icon: verdeicon}).addTo(Supermercados).bindPopup("<h1>Super Arlequin</h1> <p>Dirección: Calle Leandro Valle 140, Centro, 42800 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 07:00 a 22:00</p><p>Productos: Frutas, verduras, carnes, pescado, electrodomestricos, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/arlequien.jpg' width='300' height='150'>");    
        var minisuperchapili = L.marker([20.04910, -99.35101], {icon: verdeicon}).addTo(Supermercados).bindPopup("<h1>Mini Super Chapii</h1> <p>Dirección: V Carranza 102 col, Segunda Seccion, Barrio Alto 2da Secc, 42807 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo de 08:00 a 23:30</p><p>Productos: Frutas, verduras, carnes, pescado, , utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/chapii.png' width='300' height='150'>");    
        var superdc = L.marker([ 20.05526, -99.34420]).addTo(Mercados).bindPopup("<h1>Súper DC</h1> <p>Dirección: 5 de Mayo, Centro, 42800 Tula de Allende, Hgo.</p><p>Horario: Lunes a Domingo abierto las 24 horas</p><p>Productos: Frutas, verduras, carnes, pescado, utensilios, lacteos, licores y más.</p> <img src='static/Imagenes/superdc.png' width='300' height='150'>");
        var superdc2 = L.marker([20.05241, -99.35435]).addTo(Mercados).bindPopup("Súper DC")
        var grupoMalitntzin = L.marker([20.05906, -99.35060], {icon: purpleicon}).addTo(MateriasPrimas).bindPopup("Grupo Malintzin")
        var tianguismunicipal = L.marker([20.05678, -99.34410]).addTo(Tianguis).bindPopup("Tianguis Municipal")
        var mercadoTula = L.marker([20.05355, -99.33956], {icon: negroicon}).addTo(Mercados).bindPopup("Mercado Municipal de Tula")
        var tulacentro = L.marker([20.05690, -99.34408], {icon: negroicon}).addTo(Mercados).bindPopup("Tula Centro")

        // Control capas
        var baseMaps = {
            "Estandar": osm,
            "<span style='color: red'>Humanitario </span>": osmHOT,
            "Ciclista": cyclOSM,
            "Topográfico": topo,
            "Humanitario Oscuro": shortbread,
            "Satellite":googleSat,
            "Google Map":googleStreets
        };

        var overlayMaps = {
            "Abarrotes": Abarrotes,
            "Baratas": Baratas,
            "Materias Primas": MateriasPrimas,
            "Mercados": Mercados,  
            "Supermercados": Supermercados,
            "Tianguis": Tianguis,
            "Tiendas Departamentales": TiendasDepartamentales
        };


        var layerControl = L.control.layers(baseMaps, overlayMaps).addTo(map);
        Abarrotes.addTo(map);
        Baratas.addTo(map);
        MateriasPrimas.addTo(map);
        Mercados.addTo(map);
        Supermercados.addTo(map);
        Tianguis.addTo(map);
        TiendasDepartamentales.addTo(map);


        // Enviar coordenadas al backend
        fetch("/buscar_lugares", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ lat: lat, lon: lon })
        })
        .then(response => response.json())
        .then(data => {

            // Verifica que existan lugares
            if (data.elements) {

                data.elements.forEach(lugar => {

                    if (lugar.lat && lugar.lon) {

                        L.marker([lugar.lat, lugar.lon])
                            .bindPopup(lugar.tags?.name || "Tienda")
                            .addTo(Abarrotes)
                            .addTo(Baratas)
                            .addTo(MateriasPrimas)
                            .addTo(Mercados)
                            .addTo(Supermercados)
                            .addTo(Tianguis)
                            .addTo(TiendasDepartamentales);
                            

                    }

                });

            }

        });

    }, function() {
        alert("Debes permitir la ubicación para desbloquear esta función.");
    });
}

//Buscador
const searchInput = document.getElementById("searchBar");
const cards = document.querySelectorAll(".card");

if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        let filter = searchInput.value.toLowerCase();

        cards.forEach(card => {
            let title = card.querySelector("h3").innerText.toLowerCase();
            card.style.display = title.includes(filter) ? "flex" : "none";
        });
    });
}
document.addEventListener("DOMContentLoaded", function() {
    obtenerUbicacion();
});
