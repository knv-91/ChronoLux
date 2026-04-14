import { useState } from "react";
import ProductCard from "../components/ProductCard/ProductCard";
import "./watches.css";
import ProSearchFilter from "../components/ProSearchFilter/ProSearchFilter";
import Pagination from "../components/UI/Pagination/Pagination";

export default function Watches() {

  // Example product data
  const products = [
    { id:1, name:"Rado Captain Cook High-Tech Ceramic Automatic Chronograph", price:647300, rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Black", image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32190153_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:2, name:"Captain Cook High-Tech Ceramic Skeleton", price:487000, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Black", image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32192152_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:3, name:"Rado Hyperchrome-R32155303", price:141800, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Green", image:"https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32155303_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:4, name:"Rado Hyperchrome-R32156313", price:148000,rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Turquoise", image:"https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156313_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:5, name:"Rado Hyperchrome-R32156013", price:154100, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"White", image:"https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156013_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:6, name:"Rado Captain Cook Automatic-R32154208", price:289800, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Blue", image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32154208_sld_web_steel_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:7, name:"Rado Captain Cook High-Tech Ceramic Watch", price:641200, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Green", image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32189313_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"},
    { id:8, name:"Rado DiaStar Original Automatic-R12160253", price:166200, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Yellow", image:"https://www.rado.com/media/catalog/product/d/i/diastar_r12160253_sld_web_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:9, name:"Rado Captain Cook High-Tech Ceramic Skeleton", price:487000, rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Grey", image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32150162_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:10, name:"Rado Captain Cook Automatic Chronograph", price:462400, rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Green", image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32151318_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:11, name:"Rado Anatom Automatic Diamonds", price:505500, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Black", image:"https://www.rado.com/media/catalog/product/a/n/anatom_r10201712_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:12, name:"Rado True Square Automatic Skeleton", price:271300, rating:5, brand:"Rado", strap:"Rubber", dial:"Black", image:"https://www.rado.com/media/catalog/product/t/r/truesquare_r27197169_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:13, name:"Rado True Round x Les Couleurs® Le Corbusier", price:271300, rating:5, brand:"Rado", strap:"Stainless Steel", dial:"White", image:"https://www.rado.com/media/catalog/product/t/r/trueround_r27049012_sld_web.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:14, name:"Rado Florence Automatic Watch-R48903723", price:197300, rating:5, brand:"Rado", starp:"Stainless Steel", dial:"Green", image:"https://www.rado.com/media/catalog/product/f/l/florence_r48903723_sld_web.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:15, name:"Rado True Square Automatic Open Heart", price:283600, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Black", image:"https://www.rado.com/media/catalog/product/r/g/rgb_cat_truesquare_734_6086_3_016_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:16, name:"Rado Centrix Diamonds-R30554743", price:148000, rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Brown", image:"https://www.rado.com/media/catalog/product/r/g/rgb_cat_centrix_073_0554_3_074_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:17, name:"Rado Anatom Automatic-R10203102", price:493200, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Grey", image:"https://www.rado.com/media/catalog/product/a/n/anatom_r10203102_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:18, name:"Rado Diastar Original Automatic", price:201800, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Gold", image:"https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12161263_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:19, name:"Rado Captain Cook Over-Pole Limited Edition", price:308300, rating:4, brand:"Rado", strap:"Leather", dial:"White", image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32193018_cuir_sld_web.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:20, name:"Rado True Square Thinline-R27047902", price:215800, rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Green", image:"https://www.rado.com/media/catalog/product/t/r/truesquarethinline_r27047902_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:21, name:"Rado DiaStar Original Open Heart-R12065303", price:178100, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Brown", image:"https://www.rado.com/media/catalog/product/d/i/diastar_r12065303_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:22, name:"Rado HyperChrome-R32502403", price:129500, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Burgundy", image:"https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32502403_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:23, name:"Rado Captain Cook High-Tech Ceramic Skeleton", price:480900, rating:4, brand:"Rado", strap:"Rubber", dial:"Blue", image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32153209_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:24, name:"Rado HyperChrome Automatic Diamonds", price:604200, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Grey", image:"https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32158102_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:25, name:"Rado Centrix Automatic Diamonds Open Heart", price:345200, rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Brown", image:"https://www.rado.com/media/catalog/product/c/e/centrix_r30028902_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:26, name:"Rado DiaMaster Thinline Automatic-R14068176", price:185000, rating:4, brand:"Rado", strap:"Leather", dial:"Black", image:"https://www.rado.com/media/catalog/product/d/i/diamasterthinline_r14068176_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:27, name:"Rado DiaStar Original 60-Year Anniversary Edition", price:213700, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"White", image:"https://www.rado.com/media/catalog/product/c/a/cat_originaldiastar_764_6163_3_511_r12163118_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:28, name:"Rado Captain Cook Automatic Chronograph", price:524000, rating:4, brand:"Rado", strap:"Fabric", dial:"Blue", image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32146208_nato1_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:29, name:"Rado Coupole Automatic Power Reserve-R22879325", price:197300, rating:5, brand:"Rado", strap:"Leather", dial:"Brown", image:"https://www.rado.com/media/catalog/product/r/g/rgb_cat_coupole_772_3879_2_132_r22879325__2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:30, name:"Rado True Square Undigital-R27075152", price:271300, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Black", image:"https://www.rado.com/media/catalog/product/r/g/rgb_cat_truesquare_yoy_763_6075_3_015_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:31, name:"Rado True Round Thinline Anima Limited Edition", price:345200, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Green", image:"https://www.rado.com/media/catalog/product/r/g/rgb_cat_true_thinline_766_6112_03_031_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:32, name:"Rado True Round Thinline-R27006912", price:229100, rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Green", image:"https://www.rado.com/media/catalog/product/r/g/rgb_cat_true_thinline_420_0006_3_091_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:33, name:"Rado HyperChrome Chronograph-R32259153", price:178800, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Black", image:"https://www.rado.com/media/catalog/product/r/g/rgb_cat_hyperchrome_312_0259_3_015_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center" },
    { id:34, name:"Omega Speedmaster Moonwatch Professional", price:871400, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"White", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425004001-5bcb6e.png?w=700" },
    { id:35, name:"Omega Seamaster Aqua Terra 150M", price:711800, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"Black", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22010412101002-ceac31.png?w=700"},
    { id:36, name:"Omega Seamaster Aqua Terra 150M", price:748600, rating:5, brand:"Omega", strap:"Rubber", dial:"Turquoise", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22032412103001-d8a37b.png?w=700"},
    { id:37, name:"Omega Seamaster Diver 300M", price:699600, rating:4, brand:"Omega", strap:"Stainless Steel", dial:"Black", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-diver-300m-co-axial-master-chronometer-42-mm-21030422001010-b82f49.png?w=700"},
    { id:38, name:"Omega Seamaster Planet Ocean 600M", price:1399100, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"Blue", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-6000m-co-axial-master-chronometer-45-5-mm-21530462103002-bbbb21.png?w=700"},
    { id:39, name:"Omega Seamaster Railmaster", price:589100, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"Grey", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-railmaster-co-axial-master-chronometer-38-mm-23510382006001-128bc3.png?w=700"},
    { id:40, name:"Omega Speedmaster First OMEGA in Space", price:846800, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"Blue", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-first-omega-in-space-co-axial-master-chronometer-chronograph-39-7-mm-31030405006001-ee9450.png?w=700"},
    { id:41, name:"Omega Speedmaster Dark Side of the Moon", price:1570900, rating:5, brand:"Omega", strap:"Fabric", dial:"Grey", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-dark-side-of-the-moon-co-axial-master-chronometer-chronograph-44-25_mm-31092445006001-713efa.png?w=700"},
    { id:42, name:"Omega Speedmaster 38", price:5295400, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"Green", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-38-co-axial-chronometer-chronograph-38-mm-32455385060001-270c82.png?w=700"},
    { id:43, name:"Omega Speedmaster Two Counters Racing", price:1030900, rating:4, brand:"Omega", strap:"Stainless Steel", dial:"Black", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-racing-co-axial-master-chronometer-chronograph-44-25-mm-32930445101002-abfe3f.png?w=700"},
    { id:44, name:"Omega Speedmaster X‑33 Marstimer", price:679500, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"Black", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-x-33-marstimer-chronograph-45-mm-31890457901003-381f1e.png?w=700"},
    { id:45, name:"Omega Constellation Globemaster", price:994100, rating:5, brand:"Omega", strap:"Leather", dial:"Grey", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-globemaster-co-axial-master-chronometer-annual-calendar-41-mm-13033412206001-af0cb9.png?w=700"},
    { id:46, name:"Omega Constellation", price:1043200, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"Grey", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-co-axial-master-chronometer-41-mm-13130412199001-76628d.png?w=700"},
    { id:47, name:"Omega De Ville Prestige", price:1190400, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"Green", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-prestige-co-axial-master-chronometer-date-hand-42-mm-43420422210001-0e91d6.png?w=700"},
    { id:48, name:"Omega De Ville Tourbillon", price:22648000, rating:5, brand:"Omega", strap:"Leather", dial:"Black", image:"https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-tourbillon-co-axial-master-chronometer-43-mm-52953432201001-543ad1.png?w=700"},
    { id:49, name:"Tissot Visodate 39mm", price:88000, rating:4, brand:"Tissot", strap:"Leather", dial:"Silver", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw484c223d/product-pictures/99e26380-0e9b-4b30-b135-88fa2f8b9c9e_T157-407-16-031-00.png"},
    { id:50, name:"Tissot Visodate 39mm", price:95500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Blue", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwaf300b26/product-pictures/7692e9b9-f044-4de9-a27c-751ce00e9707_T157-407-11-041-00.png"},
    { id:51, name:"Tissot PRC 100 Solar 39mm", price:60500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Black", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw7c8b5023/product-pictures/1718b9b3-97f3-4cf0-88bf-7d3606f5edce_T151-422-33-051-00.png"},
    { id:52, name:"Tissot PRC 100 Solar 39mm", price:55500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Blue", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwecef89d7/product-pictures/fa501af9-2eaf-4769-b2c6-7bc940a4e281_T151-422-11-351-00.png"},
    { id:53, name:"Tissot Ballade 39mm", price:112500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Green", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwe78c81cf/product-pictures/fddbc77a-7076-4a8f-8f2e-e62c3c8ad2c7_T156-408-11-093-00.png"},
    { id:54, name:"Tissot Ballade Powermatic 80 Silicium", price:130000, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Silver", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwad280a52/product-pictures/5c09cc6b-b88f-479e-b404-9032ce0772c4_T108_408_22_278_00.png"},
    { id:55, name:"Tissot PRX 40mm", price:83500, rating:4, brand:"Tissot", strap:"Stainless Steel", dial:"Blue", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc538fa47/product-pictures/59b8e7b1-d4cd-44a9-a34f-553129a984c5_T137_407_11_351_00.png"},
    { id:56, name:"Tissot PRX Carbon 40.5mm", price:119000, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Black", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwee497fc0/product-pictures/7c55fbf8-5ac0-4594-8755-b4a7cbbe0c51_T137-907-97-201-00-psd.png"},
    { id:57, name:"Tissot Seastar 1000 38mm", price:70000, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Grey", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw953f5f9e/product-pictures/1fcf6b08-1d10-48c6-aa23-ebc1d46423f6_T120-217-22-061-00.png"},
    { id:58, name:"Tissot Seastar 1000 Chronograph", price:67500, rating:4, brand:"Tissot", strap:"Fabric", dial:"Black", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw9c3c1b7e/product-pictures/8d598a99-895e-473a-a0c6-95adff2a5f75_T120_417_17_051_03.png"},
    { id:59, name:"Tissot Classic Dream Swissmatic", price:63500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Silver", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw1d05deba/product-pictures/bb6d493a-a8ec-49e5-b676-09e6d00008d2_T129_407_22_031_01.png"},
    { id:60, name:"Tissot Classic Dream 42mm", price:30500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"White", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw73371782/product-pictures/c45a20e5-ff00-4619-853a-bd4889a89021_T129_410_16_013_00.png"},
    { id:61, name:"Tissot PR 100 40mm", price:42500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Green", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw943b6f23/product-pictures/880428c9-ab12-40d2-9d16-a506d926024a_T150_417_11_091_00.png"},
    { id:62, name:"Tissot PR 100 Tour de France 40mm", price:51500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Black", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw17580c54/product-pictures/180635f7-32d3-4426-bc81-9d1e999f18ec_T150_417_11_051_00.png"},
    { id:63, name:"Tissot Le Locle Gold 39.3mm", price:227500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Silver", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw9af02dd4/product-pictures/89bd4aa4-3def-4fba-ae33-687d751384a8_T932-408-41-033-00.png"},
    { id:64, name:"Tissot Le Locle Open Heart", price:93500, rating:5, brand:"Tissot", strap:"Leather", dial:"Silver", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwa0a6920c/product-pictures/51faed92-5795-4292-a338-165b2de1aff4_T006_407_16_033_01.png"},
    { id:65, name:"Tissot Carson Premium Powermatic 80", price:84500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Silver", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc35e7365/product-pictures/2b21d370-0c20-4cce-aae7-2f34d67e63bb_T122_407_11_033_00.png"},
    { id:66, name:"Tissot Carson Premium 40mm", price:41000, rating:4, brand:"Tissot", strap:"Leather", dial:"Blue", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw3bcc3d39/product-pictures/692df74f-76c4-459b-a9ea-c457fceeecbb_T122_423_16_043_00.png"},
    { id:67, name:"Tissot Chemin des Tourelles Skeleton 39mm", price:111500, rating:5, brand:"Tissot", strap:"Stainless Steel", dial:"Blue", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc76eec95/product-pictures/65bc8b58-6b52-4991-ac41-2f0f8af25c2f_T139_836_11_048_00.png"},
    { id:68, name:"Tissot Chemin Des Tourelles Skeleton 39mm", price:103500, rating:5, brand:"Tissot", strap:"Leather", dial:"Ivory", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw761beebe/product-pictures/c01327b0-a38e-4eed-85e5-3d6dc9602126_T139_836_16_261_00.png"},
    { id:69, name:"Tissot T-Touch Connect Sport 43.75mm", price:124500, rating:5, brand:"Tissot", strap:"Fabric", dial:"Black", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw965480cd/product-pictures/0f856281-a55d-45d1-94c2-f50122ae3e3e_T153_420_47_051_04.png"},
    { id:70, name:"Tissot T-Touch Connect Jungfraubahn 43.75mm", price:129000, rating:5, brand:"Tissot", strap:"Fabric", dial:"Black", image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw2776c492/product-pictures/319bf1cf-23f3-4361-abe9-b905e9e64139_T153-420-47-051-06_Shadow.png"}
  ];

  const [sort, setSort] = useState("default");
  const [brandFilter, setBrandFilter] = useState([]);
  const [strapFilter, setStrapFilter] = useState([]);
  const [dialFilter, setDialFilter] = useState([]);
  const [priceFilter, setPriceFilter] = useState(null);
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState([0,100000000]);

  const [page, setPage] = useState(1);
  const itemsPerPage = 28;

  // Filter logic
  const filtered = products.filter(p=>{

  const searchMatch =
    p.name.toLowerCase().includes(search.toLowerCase());

  const priceMatch =
    p.price >= priceRange[0] && p.price <= priceRange[1];

  const brandMatch =
    brandFilter.length===0 || brandFilter.includes(p.brand);

  const strapMatch =
    strapFilter.length===0 || strapFilter.includes(p.strap);

  const dialMatch =
    dialFilter.length===0 || dialFilter.includes(p.dial);

  return searchMatch && priceMatch && brandMatch && strapMatch && dialMatch;
  });

  // Sort logic
  const sorted = [...filtered].sort((a,b)=>{
    if(sort==="low") return a.price - b.price;
    if(sort==="high") return b.price - a.price;
    return 0;
  });

  // pagination logic
  const start = (page - 1) * itemsPerPage;
  const currentProducts = sorted.slice(
    start,
    start + itemsPerPage
  );

  const totalPages = Math.ceil(sorted.length / itemsPerPage)

  return (
    <div className="watches-page">

      {/* ===== FILTER SIDEBAR ===== */}
        <aside className="filters">
          <ProSearchFilter
          search={search}
          setSearch={setSearch}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          brandFilter={brandFilter}
          setBrandFilter={setBrandFilter}
          strapFilter={strapFilter}
          setStrapFilter={setStrapFilter}
          dialFilter={dialFilter}
          setDialFilter={setDialFilter}
          />
        </aside>

      {/* ===== PRODUCTS SECTION ===== */}
      <div className="products-area" id="products-top">

        {/* Sort Dropdown */}
        <div className="sort-bar">
          <select value={sort} onChange={(e)=>setSort(e.target.value)}>
            <option value="default">Sort By</option>
            <option value="low">Price Low → High</option>
            <option value="high">Price High → Low</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="products-grid">
          {currentProducts.map(p=>(
            <ProductCard
              key={p.id}
              id={p.id}
              image={p.image}
              name={p.name}
              price={p.price}
              rating={p.rating}
            />
          ))}
        </div>

        <Pagination
        totalPages={totalPages}
        currentPage={page}
        onPageChange={setPage}
        />

      </div>
    </div>

  );
}