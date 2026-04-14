const products = [
    { id:1,
      name:"Rado Captain Cook High-Tech Ceramic Automatic Chronograph",
      price:647300,
      rating:5,
      brand:"Rado",
      strap:"Stainless Steel",
      dial:"Black",
      description:"Precision forged through extreme engineering—the Captain Cook High-Tech Ceramic Chronograph is the result of uncompromising processes and material innovation. Born from pressure, heat, and technical mastery, its construction pushes the boundaries of what’s possible in modern watchmaking. The 43 mm monobloc case, crafted in matt black high-tech ceramic, is paired with a rose gold-coloured PVD-coated stainless steel turning bezel and a polished black ceramic insert, engraved with white Super-LumiNova® markers.",
      images:[
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32190153_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32190153_wrist_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32190153_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32190153_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32190153_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32190153_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"
      ],
        gallery:[
          "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32190153_bico_carousel_1.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center",
          "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32190153_bico_carousel_2.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center",
          "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32190153_bico_carousel_3.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center"
        ],
        specs:{ 
          global:[
            "Reference: R32190153",
            "Case Material: High-Tech Ceramic, Stainless steel / PVD",
            "Case Diameter: 43.0 mm","Movement Type: Automatic",
            "Weight: 167.8g"
          ],
          case:[
            "Diameter: 43.0 mm",
            "Thickness: 16.2mm",
            "Case Material: High-Tech Ceramic, Stainless steel / PVD",
            "Case Color: Dark",
            "Bezel: Stainless steel / PVD High-Tech Ceramic, Super-luminova® details",
            "Crown: Screwed crown, Stainless steel / PVD",
            "Caseback: Transparent sapphire case back, Titanium / PVD"
          ],
          movement:[
            "Movement Type: Automatic",
            "Caliber: R801",
            "Power Reserve: 59 hours",
            "Accuracy: Movement tested in 5 position",
            "Balance Wheel: Antimagnetic Nivachron™ hairspring"
          ],
          bracelet:[
            "Bracelet Material: High-Tech Ceramic",
            "Bracelet Color: Black",
            "CLASP: 3-fold, Titanium"
          ]},
          story:{
            title:"Captain Cook High-Tech Ceramic Chronograph",
            text:"In outdoor pursuits, at-a-glance accuracy is essential, and that comes easy with substantial hour and minute hands that point to equally purposeful indexes – all of which are finished with white Super LumiNova®. The second, minute and hour chronograph hands all sport a painted red tip for easy identification. Overall, the dial feels supremely well balanced, with its three subdials lending an unmistakeable sense of energy – a chrono hour counter is a new addition to Captain Cook chronographs. Rado’s moving anchor symbol is at 12 o’clock, rotating on a synthetic ruby backplate, and there’s a trapezoidal date window at 6 o’clock shaped to match the indexes. Around the edge runs a subtle minute track, surrounded by a turning bezel with deliberately spartan engraved markings. Collectively, it’s all a brilliant demonstration of ‘less is more’ – which helps explain why the piece never feels too energetic. This approach also applies to the Rado calibre R801 automatic movement, featuring a 59-hour power reserve, whose svelte dimensions mean the height of the case, including the crystal, measures just 16.2mm – making it easy to accessorise an outfit."},
            reviews:[
              {
                name:"Aarav Sharma",
                rating:5,
                comment:"I’ve always admired Rado watches, and this one exceeded my expectations. The ceramic finish and dial detailing are absolutely stunning. It feels incredibly refined on the wrist.",
                date:"12 Feb 2026"
              },
              {
                name:"Rohan Mehta",
                rating:5,
                comment:"The craftsmanship on this Rado is exceptional. The watch feels solid yet very comfortable to wear. Definitely a worthy addition to my collection.",
                date:"03 Jan 2026"
              },
              {
                name:"Karan Malhotra",
                rating:4,
                comment:"A very elegant timepiece. The design is minimal yet luxurious, which is exactly what I look for in a high-end watch.",
                date:"11 Dec 2026"
              },
              {
                name:"Aditya Kapoor",
                rating:5,
                comment:"This Rado watch is pure class. The finishing, weight, and movement quality truly reflect Swiss watchmaking excellence."
              }] },

    { id:2, name:"Captain Cook High-Tech Ceramic Skeleton", price:487000, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Black",
      description:"The Captain Cook High-Tech Ceramic Skeleton showcases its innovative R808 movement, a marvel of contrasts, know-how and clever geometry, that allows a distinct view of the various parts. It’s equipped with an anti-magnetic and highly reliable Nivachron™ hairspring that has been fully tested in five positions and provides up to 80 hours of power reserve. The superb matt black high-tech ceramic monobloc case is topped by a rose-gold-colour rotatable bezel with a laser-etched black ceramic insert matching the case and lugs, for visual harmony. The dial is clear and spartan, with generous geometric indices and hour/minute/second hands in rose-gold tones, treated with black Super-LumiNova® for best readability in low-light conditions.",
      images:["https://www.rado.com/media/catalog/product/c/a/captaincook_r32192152_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32192152_wrist_c.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32192152_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32192152_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32192152_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32192152_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
        specs:{
          global:["Reference: R32192152",
            "Case Diameter: 43 mm",
            "Movement Type: Automatic",
            "Weight: 144.3g"],
            case:["Diameter: 43.0 mm",
              "Thickness: 14.6 mm",
              "Bezel: Stainless steel / PVD High-Tech Ceramic",
              "Crown: Screwed crown, Stainless Steel / PVD",
              "Caseback: Transparent sapphire case back, Titanium / PVD"],
              movement:["Movement: Automatic",
                "Caliber: R808",
                "Power Reserve: 80 hours",
                "Accuracy: Movement tested in 5 position",
                "Balance Wheel: Antimagnetic Nivachron™ hairspring"],
                bracelet:["Bracelet Color: Black",
                  "CLASP: 3-fold, Titanium"]},
                  story:{
                    title:"Captain Cook High Tech Ceramic Skeleton",
                    image:"https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cchtc_hritik_roshan_5000X7409.jpg",
                    text:"Hrithik Roshan unveils the Rado Captain Cook High-Tech Ceramic Skeleton, presented for the first time in a matt black monobloc case with rose-gold embellishments. Through its black-tinted box-shaped sapphire crystal and beyond its bold hands and indexes – all brushed rose-gold-coloured, with black Super-Luminova® – its Rado calibre R808 automatic movement can be glimpsed, featuring a rose-gold-coloured centre wheel bridge. The Rado Captain Cook High-Tech Ceramic Skeleton is a dynamic fusion of watchmaking heritage, innovative materials and modern design, ready to remind the wearer of their proudest achievements and accompany them on adventures to come."},
                    reviews:[
                      {
                        name:"Dev Khanna",
                        rating:5,
                        comment:"Absolutely love the ceramic build. It feels extremely premium and looks fantastic with both formal and casual outfits.",
                        date:"23 Oct 2025"
                      },
                      {
                        name:"Rahul Bansal",
                        rating:4,
                        comment:"Beautifully crafted watch. The dial and case finishing are impressive, and it looks even better in person.",
                        date:"16 Nov 2025"
                      },
                      {
                        name:"Yuvraj Singh",
                        rating:5,
                        comment:"A masterpiece from Rado. The attention to detail is incredible and it instantly stands out among other luxury watches.",
                        date:"21 Dec 2025"
                      },
                      {
                        name:"Arjun Verma",
                        rating:5,
                        comment:"The watch feels perfectly balanced on the wrist and the design is timeless. Definitely worth the investment.",
                        date:"25 Sep 2025"
                      }
                    ] },

    { id:3, name:"Rado Hyperchrome-R32155303", price:141800, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Green",
      description:"Dynamic, sleek and sporty, the HyperChrome Quartz is designed to look good dressed up or dressed down. With its bezel in green High-Tech Ceramic, the HyperChrome Quartz is an elegant chameleon.",
      images:["https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32155303_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32155303_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32155303_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32155303_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32155303_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R32155303",
          "Case Material: Stainless steel / PVD",
          "Case Diameter: 44.9 mm",
          "Movement Type: Quartz",
          "Weight: 150g"
        ],
        case:[
          "Diameter: 44.9 mm",
          "Thickness: 10.1 mm",
          "Case Material: Stainless steel / PVD",
          "Case Color: Coloured",
          "Bezel: High-Tech Ceramic",
          "Crown: Crown, Stainless steel",
          "Caseback: Pressed, Stainless steel"
        ],
        movement:[
          "Movement Type: Quartz",
          "Caliber: R073"
        ],
        bracelet:[
          "Bracelet Material: Stainless steel / PVD",
          "Bracelet Color: Yellow Gold"
        ]
      },
    reviews:[
      {
        name:"Siddharth Jain",
        rating:4,
        comment:"Very refined and sophisticated watch. The ceramic material gives it a unique premium feel.",
        date:"1 Sep 2025"
      },
      {
        name:"Nikhil Arora",
        rating:5,
        comment:"Rado never disappoints. The quality, finishing, and elegance of this watch are simply outstanding.",
        date:"5 Nov 2025"
      },
      {
        name:"Manav Chawla",
        rating:5,
        comment:"An exceptional watch. The ceramic case and flawless finishing make it feel truly luxurious. Rado’s craftsmanship is on another level.",
        date:"5 Feb 2026"
      },
      {
        name:"Yash Oberoi",
        rating:5,
        comment:"Absolutely beautiful timepiece. The dial design is elegant and the build quality is outstanding.",
        date:"3 Mar 2026"
      }
    ] },
        
    { id:4, name:"Rado Hyperchrome-R32156313", price:148000,rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Turquoise",
      description:"Dynamic, sleek and sporty, the HyperChrome Quartz is designed to look good dressed up or dressed down. Featuring a black rotatable bezel in High-Tech Ceramic, the HyperChrome Quartz is an elegant chameleon.",
      images:["https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156313_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156313_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156313_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156313_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156313_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R32156313",
          "Case Material: Stainless Steel",
          "Case Diameter: 44.0 mm",
          "Movement Type: Quartz",
          "Weight: 164.7g"
        ],
        case:[
          "Diameter: 44.0 mm",
          "Thickness: 11.7 mm",
          "Case Material: Stainless Steel",
          "Case Color: light",
          "Bezel: Stainless Steel High-Tech Ceramic, Super-luminova® details",
          "Crown: Crown, Stainless Steel",
          "Caseback: Screwed, Stainless Steel"
        ],
        movement:[
          "Movement Type: Quartz",
          "Caliber: R073"
        ],
        bracelet:[
          "Bracelet Material: Stainless Steel",
          "Bracelet Color: Silver",
          "CLASP: 3-fold, Titanium Stainless Steel"
        ]
      },
    reviews:[
      {
        name:"Kabir Sethi",
        rating:4,
        comment:"Very sophisticated watch. It has a subtle luxury that stands out without being flashy.",
        date:"10 Jan 2025"
      },
      {
        name:"Arnav Gupta",
        rating:5,
        comment:"The detailing on the case and bracelet is incredible. It feels premium the moment you put it on.",
        date:"13 Feb 2025"
      },
      {
        name:"Lakshya Arora",
        rating:5,
        comment:"Rado has done a fantastic job with this model. The watch feels durable yet extremely refined.",
        date:"1 Mar 2026"
      },
      {
        name:"Ishaan Mehra",
        rating:4,
        comment:"A classy and elegant watch. Perfect for formal occasions and luxury events.",
        date:"22 Jan 26"
      }
    ] },

    { id:5, name:"Rado Hyperchrome-R32156013", price:154100, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"White",
      description:"Dynamic, sleek and sporty, the HyperChrome Quartz is designed to look good dressed up or dressed down. Featuring a black rotatable bezel in High-Tech Ceramic, the HyperChrome Quartz is an elegant chameleon.",
      images:["https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156013_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156013_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156013_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156013_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32156013_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "REFERENCE: R32156013",
          "CASE MATERIAL: Stainless Steel",
          "CASE DIAMETER: 44.0 mm",
          "MOVEMENT TYPE: Quartz",
          "WEIGHT: 164g"
        ],
        case:[
          "DIAMETER: 44.0 mm",
          "THICKNESS: 11.7 mm",
          "CASE MATERIAL: Stainless Steel",
          "CASE COLOR: light",
          "BEZEL: Stainless Steel High-Tech Ceramic, Super-luminova® details",
          "CROWN: Crown, Stainless Steel",
          "CASEBACK: Screwed, Stainless Steel"
        ],
        movement:[
          "MOVEMENT TYPE: Quartz",
          "CALIBER: R073"
        ],
        bracelet:[
          "BRACELET MATERIAL: Stainless steel / PVD",
          "BRACELET COLOR: Silver",
          "CLASP: 3-fold, Titanium Stainless Steel"
        ]
      },
    reviews:[
      {
        name:"Varun Khanna",
        rating:5,
        comment:"Truly a statement piece. The finishing and dial texture are simply mesmerizing.",
        date:"30 Jan 2026"
      },
      {
        name:"Harsh Vardhan",
        rating:5,
        comment:"Superb watchmaking. The weight, balance, and smooth movement make it a pleasure to wear.",
        date:"3 Feb 2026"
      },
      {
        name:"Dhruv Malhotra",
        rating:4,
        comment:"Great craftsmanship and a very distinctive design. Definitely stands out among luxury watches.",
        date:"14 Dec 2025"
      },
      {
        name:"Tanishq Jain",
        rating:5,
        comment:"I’m extremely impressed by the quality. The ceramic build gives it a very modern and premium feel.",
        date:"1 Jan 2026"
      }
    ] },

    { id:6, name:"Rado Captain Cook Automatic-R32154208", price:289800, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Blue",
      description:"The Captain Cook Automatic features a 42mm polished stainless-steel case and crown. On top, a polished stainless steel rotating bezel with a polished blue high-tech ceramic bezel insert with engraved numbers and markers in matt white Super-LumiNova®. Powering this watch is a Rado calibre R763, an automatic movement that delivers an impressive 80-hour power reserve.",
      images:["https://www.rado.com/media/catalog/product/c/a/captaincook_r32154208_sld_web_steel_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32154208_wrist_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32154208_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32154208_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32154208_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32154208_pouch_tennis_blue.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R32154208",
          "Case Material: Stainless Steel",
          "Case Diameter: 42.0 mm",
          "Movement Type: Automatic",
          "Weight: 164g"
        ],
        case:[
          "Diameter: 42.0 mm",
          "Thickness: 12.3 mm",
          "Case Material: Stainless Steel",
          "Case Color: light",
          "Bezel: Stainless Steel High-Tech Ceramic, Super-luminova® details",
          "Crown: Screwed crown, Stainless Steel",
          "Caseback: Screw-down case back Transparent sapphire case back, Stainless Steel"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R736",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: Stainless Steel",
          "Bracelet Color: Silver",
          "Clasp: 3-fold|Folding, Titanium|Stainless Steel"
        ]
      },
    reviews:[
      {
        name:"Ayaan Kapoor",
        rating:5,
        comment:"This watch is pure elegance. The detailing and finishing reflect true Swiss precision.",
        date:"26 Jan 2026"
      },
      {
        name:"Rishab Batra",
        rating:4,
        comment:"Beautiful watch with exceptional build quality. It feels incredibly comfortable despite its premium build.",
        date:"11 Dec 2025",
      },
      {
        name:"Samar Arora",
        rating:5,
        comment:"A remarkable timepiece. The dial and case finishing are simply flawless.",
        date:"22 Feb 2026"
      },
      {
        name:"Vihaan Khurana",
        rating:5,
        comment:"Luxury at its finest. This Rado watch immediately grabs attention.",
        date:"12 Dec 2025"
      }
    ] },

    { id:7, name:"Rado Captain Cook High-Tech Ceramic Watch", price:641200, brand:"Rado", strap:"Stainless Steel", dial:"Green",
      description:"Forged at 20,000°C, the 43 mm plasma high-tech ceramic case achieves a metallic brilliance—without a trace of metal. Powered by the self-winding Calibre R801 with Nivachron™ hairspring and 59-hour reserve, it delivers uncompromising precision. A luminous black dial with chronograph counters and sapphire crystal ensures clarity and performance. Finished with a black ceramic bracelet and 300 m water resistance, it defines modern adventure.",
      images:["https://www.rado.com/media/catalog/product/c/a/captaincook_r32189313_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32189313_wrist_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32189313_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32189313_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32189313_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32189313_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"
      ],
    gallery:[
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32189313_plasma_carousel_1.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32189313_plasma_carousel_2.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_chrono_r32189313_plasma_carousel_3.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center"
    ],
  specs:{
    global:[
      "Reference: R32189313",
      "Case Material: Plasma High-Tech Ceramic, Stainless Steel",
      "Case Diameter: 43.0 mm",
      "Movement Type: Automatic",
      "Weight: 169g"
    ],
    case:[
      "Diameter: 43.0 mm",
      "Thickness: 16.2 mm",
      "Case Material: Plasma High-Tech Ceramic, Stainless Steel",
      "Case Color: coloured",
      "Bezel: Stainless Steel High-Tech Ceramic, Super-luminova® details",
      "Crown: Screwed crown, Stainless Steel",
      "Caseback: Transparent sapphire case back, Titanium"
    ],
    movement:[
      "Movement Type: Automatic",
      "Caliber: R801",
      "Power Reserve: 59 hours",
      "Accuracy: Movement tested in 5 position",
      "Balance Wheel: Antimagnetic Nivachron™ hairspring"
    ],
    bracelet:[
      "Bracelet Material: Plasma High-Tech Ceramic",
      "Bracelet Color: Plasma",
      "Clasp: 3-fold, Titanium Ceramos™"
    ]
  },
reviews:[
  {
    name:"Krish Verma",
    rating:4,
    comment:"Minimal yet luxurious design. Exactly what I expect from a high-end Swiss brand.",
    date:"14 Feb 2026"
  },
  {
    name:"Aryan Malhotra",
    rating:5,
    comment:"An incredible timepiece. The ceramic finish and dial detailing make it feel truly luxurious.",
    date:"31 Dec 2025",
  },
  {
    name:"Kunal Sharma",
    rating:4,
    comment:"Very elegant watch. The craftsmanship and attention to detail are exactly what you expect from Rado.",
    date:"28 Feb 2026"
  },
  {
    name:"Ritesh Mehta",
    rating:5,
    comment:"The moment I wore it, I knew this was something special. The build quality is exceptional.",
    date:"22 Mar 2026"
  }
] },

    { id:8, name:"Rado DiaStar Original Automatic-R12160253", price:166200, rating:4, brand:"Rado", strap:"Stainless Steel", dial:"Yellow",
      description:"The unique DiaStar Original has a diameter of 38 mm and is water resistant down to 100 m. Framed by an ultra-shiny Ceramos™ coiffe with polished angles and detailing set over a matching, monochrome stainless-steel case, this beautiful watch is rounded off with a parallel-stripe-faceted sapphire crystal. Specifications include a gold brushed dial with two directions, rhodium-coloured hands with white Super-LumiNova®, and a white day date display.",
      images:["https://www.rado.com/media/catalog/product/d/i/diastar_r12160253_sld_web_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/o/r/original_r12160253_wrist_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12160253_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12160253_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12160253_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12160253_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R12160253",
          "Case Material: Ceramos™, Stainless Steel",
          "Case Diameter: 38.0 mm",
          "Movement Type: Automatic",
          "Functions: Day Date",
          "Weight: 140g"
        ],
        case:[
          "Diameter: 38.0 mm",
          "Thickness: 12.1 mm",
          "Case Material: Ceramos™, Stainless Steel",
          "Case Color: light",
          "Bezel: Ceramos™",
          "Crown: Crown, Stainless Steel"
        ],
        movement:[
          "Movement Type: Automatic",
          "Functions: Day Date",
          "Caliber: R764",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: Stainless Steel / PVD",
          "Bracelet Color: Silver",
          "Clasp: 3-fold, Stainless steel / PVD"
        ]
      },
    reviews:[
      {
        name:"Neeraj Arora",
        rating:5,
        comment:"A stunning watch with timeless design. It easily stands out among other luxury watches.",
        date:"25 Apr 2026"
      },
      {
        name:"Sahil Khanna",
        rating:4,
        comment:"Beautifully crafted piece. The materials and finishing feel extremely premium.",
        date:"4 May 2026"
      },
      {
        name:"Vivek Sethi",
        rating:5,
        comment:"Absolutely love the ceramic case. It gives the watch a very modern and refined look.",
        date:"24 Feb 2026"
      },
      {
        name:"Mohit Bansal",
        rating:5,
        comment:"Outstanding craftsmanship. The dial and bracelet finishing are flawless.",
        date:"11 Nov 2025"
      }
    ] },

    { id:9, name:"Rado Captain Cook High-Tech Ceramic Skeleton", price:487000, rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Grey",
      description:"The Captain Cook High-Tech Ceramic Skeleton showcases its innovative R808 movement, a marvel of contrasts, know-how and clever geometry, that allows a distinct view of the various parts. It’s equipped with an anti-magnetic and highly reliable Nivachron™ hairspring that has been fully tested in five positions and provides up to 80 hours of power reserve. The superb matt olive-green high-tech ceramic monobloc case is topped by a rose-gold-colour rotatable bezel with a matt olive-green ceramic insert to match the case and lugs, for visual harmony.",
      images:["https://www.rado.com/media/catalog/product/c/a/captaincook_r32150162_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32150162_wrist_d.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32150162_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32150162_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32150162_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32150162_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      gallery:[
        "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2024/CC_HTC_Skeleton_Olive/PDP_CC_HTC_Skeleton_carousel_1.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center",
        "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2024/CC_HTC_Skeleton_Olive/PDP_CC_HTC_Skeleton_carousel_2.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center",
        "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2024/CC_HTC_Skeleton_Olive/PDP_CC_HTC_Skeleton_carousel_3.jpg?im=Resize=(1024,682),aspect=fill;Crop=(0,0,1024,682),gravity=Center"
      ],
    specs:{
      global:[
        "Reference: R32150162",
        "Case Material: High-Tech Ceramic",
        "Case Diameter: 43.0 mm",
        "Movement Type: Automatic",
        "Weight: 151.3g"
      ],
      case:[
        "Diameter: 43.0 mm",
        "Thickness: 14.6 mm",
        "Case Material: High-Tech Ceramic",
        "Case Color: coloured",
        "Bezel: Stainless steel / PVD High-Tech Ceramic, Super-luminova® details",
        "Crown: Screwed crown, Stainless steel / PVD",
        "Caseback: Transparent sapphire case back, Titanium"
      ],
      movement:[
        "Movement Type: Automatic",
        "Caliber: R808",
        "Power Reserve: 80 hours",
        "Accuracy: Movement tested in 5 position",
        "Balance Wheel: Antimagnetic Nivachron™ hairspring"
      ],
      bracelet:[
        "Bracelet Material: High-Tech Ceramic, Titanium",
        "Bracelet Color: Green",
        "Clasp: 3-fold, Titanium"
      ]
    },
    story:{
      title:"Captain Cook High-Tech Ceramic Skeleton",
      image:"https://www.rado.com/media/sgecom_contentsystem/Campaigns/2024/CC_HTC_Skeleton_Olive/PDP_CC_HTC_Skeleton_doomino_big.jpg",
      text:"Wearing rich and evocative olive tones, the new Captain Cook High-Tech Ceramic Skeleton shows, rather conclusively, that some of the best adventure occurs right where most people live, at the heart of the modern metropolis. At ease in every facet of your explorations, in daytime, midday or through an endless night, this very iconic timepiece brings outstanding Rado precision and reliability to accompany your busy journey. Though completely comfortable in rubber-strap attire, the new Captain Cook also features a superb triple-row bracelet completely crafted from Rado high-tech ceramic. It is the perfect complement to its monobloc ceramic case, the latter topped by a warm, bright rose-gold-coloured PVD treated stainless-steel rotatable bezel."
    },
    reviews:[
      {
        name:"Ankit Kapoor",
        rating:4,
        comment:"Very sophisticated watch. Perfect balance between elegance and performance.",
        date:"30 May 2026"
      },
      {
        name:"Deepanshu Jain",
        rating:5,
        comment:"Rado truly delivers luxury and precision. This watch feels like a masterpiece.",
        date:"19 Apr 2026"
      },
      {
        name:"Raghav Arora",
        rating:5,
        comment:"The watch feels incredibly solid and premium on the wrist. Worth every rupee.",
        date:"1 Feb 2026"
      },
      {
        name:"Nitin Khurana",
        rating:4,
        comment:"A refined and elegant timepiece. It’s perfect for formal occasions.",
        date:"3 Mar 2026"
      }
    ] },

    { id:10, name:"Rado Captain Cook Automatic Chronograph", price:462400, rating:5, brand:"Rado", strap:"Stainless Steel", dial:"Green",
      description:"Embark on a journey of style with the Rado Captain Cook Automatic Chronograph watch. Equipped with the automatic Rado calibre R801 movement, this watch delivers impeccable precision and reliability. With a 59-hour power reserve and an antimagnetic Nivachron™ hairspring, it ensures accurate timekeeping even in challenging environments. Adjusted in five positions, it surpasses expectations in terms of performance. The polished stainless steel case of 43 mm exudes a rugged elegance. The box-shaped sapphire crystal, with anti-reflective coating on both sides, offers exceptional durability and clarity.",
      images:["https://www.rado.com/media/catalog/product/c/a/captaincook_r32151318_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32151318_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32151318_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32151318_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32151318_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/p/a/packaging_r32151318_open_transparent_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R32138303",
          "Case Material: High-Tech Ceramic, Stainless Steel, Stainless Steel / PVD",
          "Case Diameter: 42.0 mm",
          "Movement Type: Automatic",
          "Functions: Date",
          "Weight: 165g"
        ],
        case:[
          "Diameter: 42.0 mm",
          "Thickness: 12.3mm",
          "Case Material: High-Tech Ceramic, Stainless Steel, Stainless steel / PVD",
          "Case color: light",
          "Crown: Screw-down case back"
        ],
        movement:[
          "Movement type: Automatic",
          "Functions: Date",
          "Caliber: R763",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: Stainless steel / PVD"
        ]
      },
    reviews:[
      {
        name:"Piyush Verma",
        rating:5,
        comment:"The detailing on the dial is exceptional. You can immediately see the quality.",
        date:"17 Mar 2026"
      },
      {
        name:"Shubham Malhotra",
        rating:5,
        comment:"This watch is a perfect example of luxury watchmaking. Absolutely love the design.",
        date:"22 Apr 2026"
      },
      {
        name:"Abhishek Sethi",
        rating:4,
        comment:"Premium build quality and a timeless aesthetic. Very happy with the purchase.",
        date:"11 Feb 2026"
      },
      {
        name:"Aman Chawla",
        rating:5,
        comment:"One of the most beautiful watches I’ve owned. The finishing is remarkable.",
        date:"26 Jan 2026"
      }
    ] },

    { id:11, name:"Rado Anatom Automatic Diamonds", price:505500, brand:"Rado", strap:"Stainless Steel", dial:"Black",
      description:"Since its debut in 1983, the Rado Anatom has stood as a symbol of groundbreaking design and ultimate comfort. Its signature feature is the cylindrical metallised sapphire crystal with bevelled edges on both sides, extending seamlessly into the high-tech ceramic bracelet, creating a smooth, continuous form that merges the case and bracelet into a unified, cohesive shape. Crafted from polished black high-tech ceramic links and polished stainless steel middle links, the bracelet is meticulously secured by a brushed stainless steel 3-fold clasp. Beneath this distinctive crystal lies a black lacquered dial. 3 Top Wesselton full cut diamonds and Rhodium-coloured hands with coated white Super-LumiNova® create a radiant contrast against the dial’s depth.",
      images:["https://www.rado.com/media/catalog/product/a/n/anatom_r10201712_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10201712_wrist_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10201712_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10201712_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10201712_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10201712_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R10201712",
          "Case Material: High-Tech Ceramic, Stainless steel / PVD",
          "Case Diameter: 32.5 mm",
          "Movement Type: Automatic",
          "Weight: 140g"
        ],
        case:[
          "Diameter: 32.5 mm",
          "Thickness: 11.3 mm",
          "Case Material: High-Tech Ceramic, Stainless steel / PVD",
          "Case Color: Dark",
          "Bezel: High-Tech Ceramic, Carat",
          "Crown: Crown, High-Tech Ceramic",
          "Caseback: Transparent sapphire case back, Stainless Steel"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R766",
          "Power Reserve: 72 hours",
          "Accuracy: Movement tested in 5 positions",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: High-Tech Ceramic, Stainless Steel",
          "Bracelet Color: Black",
          "Clasp: 3-fold, Brushed Stainless Steel"
        ]
      } },

    { id:12, name:"Rado True Square Automatic Skeleton", price:271300, brand:"Rado", strap:"Rubber", dial:"Black",
      description:"The Rado True Square Skeleton unites complex high-tech materials and ultra fine craftsmanship. Housed in a 38 mm matte black high-tech ceramic monobloc case, the R808 skeleton movement is equipped with 25 jewels and offers an 80-hour power reserve. Rigorously tested in five positions, it features an antimagnetic Nivachron™ hairspring and horizontal Côtes de Genève decorations on the dial side, making this movement a pure demonstration of the Swiss legacy in high-precision engineering. Crowned by a flat sapphire crystal, the dial is a symphony of layered craftsmanship.",
      images:["https://www.rado.com/media/catalog/product/t/r/truesquare_r27197169_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_r27197169_wrist_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_r27197169_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_r27197169_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_r27197169_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_r27197169_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R27197169",
          "Case Material: High-Tech Ceramic",
          "Case Diameter: 38.0 mm",
          "Movement Type: Automatic",
          "Weight: 86.6g"
        ],
        case:[
          "Diameter: 38.0 mm",
          "Thickness: 9.7 mm",
          "Case Material: High-Tech Ceramic",
          "Case Color: Dark",
          "Crown: Crown, High-Tech Ceramic",
          "Caseback: Transparent sapphire case back, Titanium / PVD"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R808",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: Caoutchouc / Rubber",
          "Bracelet Color: Black",
          "Clasp: Extendable Folding Clasp, High-Tech Ceramic Stainless Steel"
        ]
      } },

    { id:13, name:"Rado True Round x Les Couleurs® Le Corbusier", price:271300, brand:"Rado", strap:"Stainless Steel", dial:"White",
      description:"A high-tech ceramic bracelet and monobloc case in matt BLANC IVOIRE (4320B) match the colour from Le Corbusier’s Polychromie Architecturale, confirming Rado as the Master of Materials. The curved sapphire crystal and high-tech ceramic ensure that the watch maintains its as-new appearance. Designed to be complementary, the hands feature other colours from the Polychromie Architecturale. The watch is powered by the Rado calibre R763 automatic movement, offering an 80-hour power reserve and featuring an antimagnetic Nivachron™ hairspring.",
      images:["https://www.rado.com/media/catalog/product/t/r/trueround_r27049012_sld_web.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/trueround_r27049012_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/trueround_r27049012_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/trueround_r27049012_c.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/trueround_r27049012_d.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R27049012",
          "Case Material: High-Tech Ceramic",
          "Case Diameter: 40.0 mm",
          "Movement Type: Automatic",
          "Weight: 113g"
        ],
        case:[
          "Diameter: 40 mm",
          "Thickness: 10.4 mm",
          "Case Material: High-Tech Ceramic",
          "Case Color: light",
          "Crown: Crown, High-Tech Ceramic",
          "Caseback: Transparent sapphire case back, Titanium"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R763",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Color: White",
          "Clasp: 3-fold, Titanium"
        ]
      },
    gallery:[
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2026/True_Round_Le_Corbusier_Colours/STILLS/True_Round_x_Les_Couleurs__Le_Corbusier_R27049012_LS_a_3x2.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2026/True_Round_Le_Corbusier_Colours/STILLS/La_Cit_Radieuse_retouched.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2026/True_Round_Le_Corbusier_Colours/STILLS/True_Round_x_Les_Couleurs__Le_Corbusier_R27111162_LS_b_3x2.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center"
    ] },

    { id:14, name:"Rado Florence Automatic Watch-R48903723", price:197300, brand:"Rado", strap:"Stainless Steel", dial:"Green",
      description:"The Rado Florence combines Renaissance-inspired elegance with Swiss precision. Its slim case and seven-link bracelet ensure comfort, while the edge-to-edge sapphire crystal adds durability. The green dial features yellow gold-tone hands with Super-LumiNova®, four diamond hour markers, and a matching date display at 6 o’clock. Powered by the automatic Rado calibre R763 with an 80-hour power reserve and anti-magnetic Nivachron™ hairspring, it offers both style and reliable performance",
      images:["https://www.rado.com/media/catalog/product/f/l/florence_r48903723_sld_web.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/f/l/florence_r48903723_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/f/l/florence_r48903723_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/f/l/florence_r48903723_wrist.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/f/l/florence_r48903723_c.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/f/l/florence_r48903723_d.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R48903723",
          "Case Material: Stainless Steel",
          "Case Diameter: 39.0 mm",
          "Movement Type: Automatic",
          "Weight: 128g"
        ],
        case:[
          "Diameter: 39.0 mm",
          "Thickness: 11.0 mm",
          "Case Material: Stainless Steel",
          "Case Color: light",
          "Bezel: Stainless steel / PVD, Carat",
          "Crown: Crown, Stainless steel / PVD",
          "Caseback: Transparent sapphire case back, Stainless Steel"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R763",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Color: Silver",
          "Clasp: 3-fold, Stainless Steel"
        ]
      },
    gallery:[
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/PDP_Florence_R48903723_9x16.jpg",
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/PDP_Florence_R48903723_3x2.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/PDP_Florence_R48903723_1x1.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center"
    ] },

    { id:15, name:"Rado True Square Automatic Open Heart", price:283600, brand:"Rado", strap:"Stainless Steel", dial:"Black", 
      description:"At Rado, we made our name producing square high-tech ceramic watches. The True Square is a new take on an iconic Rado shape. Our first watch made using a square injected monobloc high-tech ceramic case, the True Square is light, scratch-resistant and comfortable to wear. Distinctive and design-led the Rado True Square Automatic Open Heart is the shape of things to come.",
      images:["https://www.rado.com/media/catalog/product/r/g/rgb_cat_truesquare_734_6086_3_016_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_r27086162_wrist_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_0173460863016_r27086162_a_3.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_r27086162_wrist_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_0173460863016_r27086162_b_3.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_0173460863016_r27086162_c_3.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R27086162",
          "Case Material: High-Tech Ceramic",
          "Case Diameter: 38.0 mm",
          "Movement Type: Automatic",
          "Weight: 120g"
        ],
        case:[
          "Diameter: 38.0 mm",
          "Thickness: 9.7 mm",
          "Case Material: High-Tech Ceramic",
          "Case Color: dark",
          "Crown: Crown, High-Tech Ceramic",
          "Caseback: Titanium / PVD"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R734",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: High-Tech Ceramic",
          "Bracelet Color: Black",
          "Clasp: 3-fold, Titanium"
        ]
      },
    gallery:[
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/true-square-black-carousel-a.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/true-square-black-carousel-b.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/true-square-black-carousel-e.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center"
    ] },

    { id:16, name:"Rado Centrix Diamonds-R30554743", price:148000, brand:"Rado", strap:"Stainless Steel", dial:"Brown",
      description:"The Rado Centrix Diamonds proves its versatility in a range of different sizes and colour combinations, all with the glamorous sparkle of diamonds on the dial, guaranteeing that there is a model to suit all tastes. With Rado’s signature sapphire crystal adding scratch-resistant shine, these watches are designed to look good for life.",
      images:["https://www.rado.com/media/catalog/product/r/g/rgb_cat_centrix_073_0554_3_074_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/e/centrix_01_073_0554_3_074_r30554743_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/e/centrix_01_073_0554_3_030_r30554303_c.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R30554743",
          "Case Material: Stainless Steel, Stainless steel / PVD",
          "Case Diameter: 38.0 mm",
          "Movement Type: Quartz",
          "Functions: Date",
          "Weight: 127g"
        ],
        case:[
          "Diameter: 38.0 mm",
          "Thickness: 7.3 mm",
          "Case Material: Stainless Steel, Stainless steel / PVD",
          "Case Color: coloured"
        ],
        movement:[
          "Movement Type: Quartz",
          "Functions: Date",
          "Caliber: R073"
        ],
        bracelet:[
          "Bracelet Material: Stainless Steel, Stainless steel / PVD, Titanium"
        ]
      } },

    { id:17, name:"Rado Anatom Automatic-R10203102", price:493200, brand:"Rado", strap:"Stainless Steel", dial:"Grey",
      description:"Since its debut in 1983, the Rado Anatom has stood as a symbol of groundbreaking design and ultimate comfort. Its signature feature is the cylindrical metallised sapphire crystal with beveled edges on both sides, extending seamlessly into the plasma high-tech ceramic bracelet, creating a smooth, continuous form that merges the case and bracelet into a unified, cohesive shape. Crafted from polished plasma high-tech ceramic links and polished rose gold coloured PVD coated stainless steel middle links, the bracelet is meticulously secured by a brushed stainless steel 3-fold clasp.",
      images:["https://www.rado.com/media/catalog/product/a/n/anatom_r10203102_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10203102_wrist_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10203102_a_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10203102_wrist_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10203102_b_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10203102_c_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/a/n/anatom_r10203102_d_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R10203102",
          "Case Material: Plasma High-Tech Ceramic, Stainless steel / PVD",
          "Case Diameter: 32.5 mm",
          "Movement Type: Automatic",
          "Weight: 137g"
        ],
        case:[
          "Diameter: 32.5 mm",
          "Thickness: 11.3 mm",
          "Case Material: Plasma High-Tech Ceramic, Stainless steel / PVD",
          "Case Color: light",
          "Crown: Crown, Plasma High-Tech Ceramic",
          "Caseback: Transparent sapphire case back, Stainless Steel"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R766",
          "Power Reserve: 72 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: Plasma High-Tech Ceramic, Stainless steel / PVD",
          "Bracelet Color: Plasma",
          "Clasp: 3-fold, Brushed Stainless steel / PVD"
        ]
      } },

    { id:18, name:"Rado Diastar Original Automatic", price:201800, brand:"Rado", strap:"Stainless Steel", dial:"Gold",
      description:"The Rado DiaStar Original is a truly iconic watch from Rado. This version features a 38mm size, yellow gold pvd coated Ceramos™ bezel and faceted sapphire crystal with an antireflective coating. The modern interpretation of the Rado “watch for a lifetime”. Powered by the Rado calibre R764 automatic movement with 80 hours of power reserve, an antimagnetic Nivachron™ hairspring and exceeding standard testing requirements, being tested and adjusted in five positions. Reliability and accuracy are assured. The movement features a day and date display. The dial features a mosaic style pattern, with different shapes given different finishes, each finish on a different level. This multi layered effect giving the watch dial depth and intrigue. Eleven, clear, crystal stones complete the look. A design classic from Rado.",
      images:["https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12161263_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12161263_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12161263_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12161263_c.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12161263_d.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R12161263",
          "Case Material: Stainless steel / PVD",
          "Case Diameter: 38.0 mm",
          "Movement Type: Automatic",
          "Weight: 140g"
        ],
        case:[
          "Diameter: 38.0 mm",
          "Thickness: 12.1 mm",
          "Case Material: Stainless steel / PVD",
          "Case Color: coloured",
          "Bezel: Ceramos™ PVD",
          "Crown: Crown, Stainless steel / PVD",
          "Caseback: Pressed, Stainless steel / PVD"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R764",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Color: Yellow Gold",
          "Clasp: 3-fold, Stainless steel / PVD"
        ]
      } },

    { id:19, name:"Rado Captain Cook Over-Pole Limited Edition", price:308300, brand:"Rado", strap:"Leather", dial:"White",
      description:"The Captain Cook Over-Pole is back! A stunning new Limited Edition reprises the key features of previous versions, in particular the R862 Worldtimer manual-winding movement. Robust, precise, and guaranteed to perform thanks to rigorous in-house testing in 5 separate positions, it is mounted within a bold 39 mm case. Côtes-de-Genève surface finishing, blued screws and gold-coloured details are easily admired through the sapphire crystal on the back.",
      images:["https://www.rado.com/media/catalog/product/c/a/captaincook_r32193018_cuir_sld_web.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/o/v/overpole_r32193018_wrist_leather_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/o/v/overpole_r32193018_wrist_leather_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32193018_a_cuir_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32193018_b_cuir_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R2193018",
          "Case Material: Stainless steel / PVD",
          "Case Diameter: 39.0 mm",
          "Movement Type: Handwinding",
          "Weight: 63.2g"
        ],
        case:[
          "Diameter: 39.00 mm",
          "Thickness: 10.9 mm",
          "Case Material: Stainless steel / PVD",
          "Case Color: coloured",
          "Bezel: Stainless steel / PVD High-Tech Ceramic",
          "Crown: Crown, Stainless steel / PVD",
          "Caseback: Screw-down case back Transparent sapphire case back, Stainless Steel"
        ],
        movement:[
          "Movement Type: Handwinding",
          "Caliber: R862",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: Leather, Stainless steel / PVD",
          "Bracelet Color: Brown|Yellow Gold",
          "Buckle: Pin buckle, Stainless steel / PVD"
        ]
      },
    gallery:[
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2025/overpole_gold/cc_overpole_picture_carousel_3_5000X3756.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2025/overpole_gold/cc_overpole_picture_carousel_4_5000X3756.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2025/overpole_gold/cc_overpole_picture_carousel_5_5000X3756.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center"
    ] },

    { id:20, name:"Rado True Square Thinline-R27047902", price:215800, brand:"Rado", strap:"Stainless Steel", dial:"Green",
      description:"Experience the harmonious blend of artistic expression and Swiss precision with the Rado True Square Thinline. Powered by a reliable Quartz Rado calibre R420 movement, this watch ensures precise timekeeping with effortless elegance. The 37 mm case size strikes the perfect balance between style and wearability, making it suitable for any occasion. The polished green high-tech ceramic case and crown exhibit a bold and contemporary aesthetic, embodying the essence of modern design.",
      images:["https://www.rado.com/media/catalog/product/t/r/truesquarethinline_r27047902_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquarethinline_r27047902_wrist_f.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquarethinline_r27047902_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquarethinline_r27047902_wrist_d.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquarethinline_r27047902_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquarethinline_r27047902_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquarethinline_r27047902_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R27047902",
          "Case Material: High-Tech Ceramic",
          "Case Diameter: 37.00 mm",
          "Movement Type: Quartz",
          "Weight: 86.7g"
        ],
        case:[
          "Diameter: 37.0 mm",
          "Thickness: 5.0 mm",
          "Case Material: High-Tech Ceramic",
          "Case Color: coloured",
          "Crown: Crown, High-Tech Ceramic",
          "Caseback: Pressed, Titanium"
        ],
        movement:[
          "Movement Type: Quartz",
          "Caliber: R420"
        ],
        bracelet:[
          "Bracelet Material: High-Tech Ceramic",
          "Bracelet Color: Green",
          "Clasp: 3-fold, Titanium"
        ]
      } },

    { id:21, name:"Rado DiaStar Original Open Heart-R12065303", price:178100, brand:"Rado", strap:"Stainless Steel", dial:"Brown",
      description:"In 1962, Rado revolutionised watchmaking with its scratch-resistant DiaStar. Incorporating the bold and ageless appeal of the first DiaStar, the Original bears the features and functions Rado enthusiasts know and the distinctive look they love. The vertical faceted sapphire crystal shows the brown open heart designed dial with 6 cubic zirconia. The open heart designed dial gives a lighter to the automatic R764 movement with 80 hours of power reserve and sunray guilloche pattern decoration.",
      images:["https://www.rado.com/media/catalog/product/d/i/diastar_r12065303_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/o/r/original_r12065303_wrist_c.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12065303_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12065303_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12065303_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12065303_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R12065303",
          "Case Material: Stainless Steel",
          "Case Diameter: 35.00 mm",
          "Movement Type: Automatic",
          "Weight: 106.3g"
        ],
        case:[
          "Diameter: 35.0 mm",
          "Thickness: 11.9 mm",
          "Case Material: Stainless steel / PVD",
          "Case Color: coloured",
          "Bezel: PVD-coated hardmetal",
          "Crown: Crown, Stainless steel / PVD",
          "Caseback: Transparent sapphire case back, Stainless Steel"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R734",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring",
        ],
        bracelet:[
          "Bracelet Material: Stainless steel / PVD",
          "Bracelet Color: Rose Gold",
          "Clasp: Folding clasp, Stainless Steel / PVD"
        ]
      } },

    { id:22, name:"Rado HyperChrome-R32502403", price:129500, brand:"Rado", strap:"Stainless Steel", dial:"Burgundy",
      description:"Dynamic, sleek and sporty, the HyperChrome Quartz is designed to look good dressed up or dressed down. With its bezel in black High-Tech Ceramic, the HyperChrome Quartz is an elegant chameleon.",
      images:["https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32502403_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32502403_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32502403_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32502403_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32502403_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R32502403",
          "Case Material: Stainless Steel",
          "Case Diameter: 44.9 mm",
          "Movement: Quartz",
          "Weight: 150g"
        ],
        case:[
          "Diameter: 44.9 mm",
          "Thickness: 10.1 mm",
          "Case Material: Stainless Steel",
          "Case Color: light",
          "Bezel: High-Tech Ceramic",
          "Crown: Crown, Stainless Steel"
        ],
        movement:[
          "Movement Type: Quartz",
          "Caliber: R073"
        ],
        bracelet:[
          "Bracelet Material: Stainless Steel",
          "Bracelet Color: Silver",
          "Clasp: 3-fold, Titanium Stainless Steel"
        ]
      } },

    { id:23, name:"Rado Captain Cook High-Tech Ceramic Skeleton", price:480900, brand:"Rado", strap:"Rubber", dial:"Blue",
      description:"The Captain Cook High-Tech Ceramic Skeleton showcases its innovative R808 movement, a marvel of contrasts, know-how and clever geometry, that allows a distinct view of the various parts. It’s equipped with an anti-magnetic and highly reliable NivachronTM hairspring that has been fully tested in five positions and provides up to 80 hours of power reserve. The superb matt navy blue high-tech ceramic monobloc case is topped by a polished navy blue high-tech ceramic rotatable bezel with a navy blue ceramic insert to match the case and lugs, for visual harmony.",
      images:["https://www.rado.com/media/catalog/product/c/a/captaincook_r32153209_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32153209_wrist_c.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32153209_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32153209_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32153209_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32153209_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R32153209",
          "Case Material: High-Tech Ceramic",
          "Case Diameter: 43.0 mm",
          "Movement Type: Automatic",
          "Weight: 111.7g"
        ],
        case:[
          "Diameter: 43.0 mm",
          "Thickness: 14.6 mm",
          "Case Material: High-Tech Ceramic",
          "Case Color: coloured",
          "Bezel: High-Tech Ceramic, Super-luminova® details",
          "Crown: Screwed Crown, High-Tech Ceramic",
          "Caseback: High-Tech Ceramic, Super-luminova® details",
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R808",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: Caoutchouc / Rubber, High-Tech Ceramic",
          "Bracelet Color: Blue",
          "Clasp: Folding, Stainless Steel"
        ]
      },
    story:{
      title:"Captain Cook High-Tech Ceramic Skeleton",
      image:"https://www.rado.com/media/sgecom_contentsystem/PDP_Images/cc_htc_blue_domino_5000X7409.jpg",
      text:"The companion Captain Cook High-Tech Ceramic Skeleton, a model appreciated for its adventurous character and rugged good looks, boasts a slightly different application of the new colour. The deep navy blue wears a matt finish, particularly well-suited to the sportier Captain Cook, and the bezel teeth are polished to a bright shine that beautifully complements the signature box-shaped sapphire crystal. The glass is treated with an anti-reflective coating on both faces, for best readability, and a second sapphire crystal is set into the case back, to allow a full appreciation of the timepiece’s workings and skeletonised calibre. The R808 movement, a marvel of watchmaking engineering and finishing, is equipped with a cutting-edge Nivachron™ hairspring, highly resistant to shocks, thermal variations and magnetic fields."
    } },

    { id:24, name:"Rado HyperChrome Automatic Diamonds", price:604200, brand:"Rado", strap:"Stainless Steel", dial:"Grey",
      description:"The polished plasma high-tech ceramic construction, including an injected monobloc case, makes the HyperChrome Automatic Diamonds a light, scratch-resistant and hypoallergenic watch. The grey smocked sapphire crystal dial with its rose gold-coloured applied indexes with black veneer and white Super-LumiNova® perfectly match the rose gold-coloured hands. Through the black smocked dial you can see the remarkable calibre R734 with its open heart design.",
      images:["https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32158102_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32158102_wrist_g.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32158102_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32158102_wrist_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32158102_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32158102_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32158102_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R32158102",
          "Case Material: Plasma High-Tech Ceramic",
          "Case Diameter: 42.0 mm",
          "Movement Type: Automatic",
          "Weight: 127g"
        ],
        case:[
          "Diameter: 42.0 mm",
          "Thickness: 10.2 mm",
          "Case Material: Plasma High-Tech Ceramic",
          "Case Color: light",
          "Bezel: Stainless steel / PVD, 64 Diamonds - 0.95300 Carat",
          "Crown: Crown, Stainless steel / PVD",
          "Caseback: Transparent sapphire case back, Titanium"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R734",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: Plasma High-Tech Ceramic",
          "Bracelet Color: Grey",
          "Clasp: 3-fold, Titanium"
        ]
      } },

    { id:25, name:"Rado Centrix Automatic Diamonds Open Heart", price:345200, brand:"Rado", strap:"Stainless Steel", dial:"Brown",
      description:"Experience the harmonious blend of artistic expression and design stylings with the Rado Centrix Open Heart watch. As the constellations write their eternal stories above our heads, they build bridges for lovers to meet. A large window, reminiscent at once of dawn and dusk, beautifully frames a state-of-the-art R734 automatic movement with 80 hours of power reserve and an antimagnetic NivachronTM hairspring, as well as a deeply elegant rippled-sunlight ondulé soleil motif on chosen component surfaces.",
      images:["https://www.rado.com/media/catalog/product/c/e/centrix_r30028902_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/e/centrix_r30028902_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/e/centrix_r30028902_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/e/centrix_r30028902_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/e/centrix_r30028902_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R30028902",
          "Case Material: Stainless steel / PVD",
          "Movement Type: Automatic",
          "Weight: 130g"
        ],
        case:[
          "Diameter: 39.5 mm",
          "Thickness: 11.3 mm",
          "Case Material: Stainless steel / PVD",
          "Case Color: coloured",
          "Bezel: Carat",
          "Crown: Crown, Stainless steel / PVD",
          "Caseback: Transparent sapphire case back, Stainless Steel"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R734",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 positions",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: High-Tech Ceramic, Stainless steel / PVD",
          "Bracelet Color: Brown",
          "Clasp: 3-fold, Stainless Steel Brushed"
        ]
      },
      story:{
        title:"CENTRIX OPEN HEART JUBILÉ",
        image:"https://www.rado.com/media/sgecom_contentsystem/Campaigns/2024/Centrix_Open_Heart/Centrix_open_heart_mobile_hero1.jpg",
        text:"While most watches are usually about familiar shapes wrapped in grand craftsmanship, in the best cases, the new Centrix establishes a fresh new narrative, with design stylings and elements that speak of eternal love, sparkling memories and places where only the purest hearts may travel. The new Centrix Open Heart tells a Rado love story to match the most evocative moods that the brand has ever created."
      },
    gallery:[
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2024/Centrix_Open_Heart/Packshot-Double-Domino-Small-Square.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2024/Centrix_Open_Heart/Lifestyle-Mosaic-Rectangle-Alba-Hands.jpg",
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/2024/Centrix_Open_Heart/Lifestyle-Mosaic-Rectangle-Alba-Bridge.jpg"
    ] },

    { id:26, name:"Rado DiaMaster Thinline Automatic-R14068176", price:185000, brand:"Rado", strap:"Leather", dial:"Black",
      description:"Introducing the Rado DiaMaster Thinline Automatic: Powered by the automatic Rado calibre R766 movement, this watch seamlessly combines tradition and innovation. With an impressive 72-hour power reserve this watch ensures long duration. Housed in a 41 mm polished rose gold coloured Ceramos™ case, the DiaMaster Thinline Automatic exhibits a monobloc construction for enhanced durability. The pressed titanium case back, fitted with a sapphire crystal, adds a touch of sophistication.",
      images:["https://www.rado.com/media/catalog/product/d/i/diamasterthinline_r14068176_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diamasterthinline_r14068176_wrist_m_f.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diamasterthinline_r14068176_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diamasterthinline_r14068176_b_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diamasterthinline_r14068176_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diamasterthinline_r14068176_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R14068176",
          "Case Material: Ceramos™",
          "Case Diameter: 41.0 mm",
          "Movement Type: Automatic",
          "Weight: 57g"
        ],
        case:[
          "Diameter: 41.0 mm",
          "Thickness: 8.3 mm",
          "Case Material: Ceramos™",
          "Case Color: coloured",
          "Crown: Crown, Ceramos™",
          "Caseback: Transparent sapphire case back, Titanium"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R766",
          "Power Reserve: 72 hours"
        ],
        bracelet:[
          "Bracelet Material: Leather",
          "Bracelet Color: Brown",
          "Clasp: Folding, Stainless Steel Ceramos™"
        ]
      } },
        
    { id:27, name:"Rado DiaStar Original 60-Year Anniversary Edition", price:213700, brand:"Rado", strap:"Stainless Steel", dial:"White",
      description:"The DiaStar Original 60-Year Anniversary Edition has been created in collaboration with the Swiss designer Alfredo Häberli. Framed by a radial-brushed Ceramos™ coiffe with polished angles and detailing set over a matching, monochrome stainless steel case, the watch also features a sapphire crystal with hexagonal facets to mark six decades since the original watch. The case and dial are made in a monochromatic colour scheme, whereas the hands and hour markers are coloured with a touch of Super-LumiNova®.",
      images:["https://www.rado.com/media/catalog/product/c/a/cat_originaldiastar_764_6163_3_511_r12163118_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/o/r/original_r12163118_wrist_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12163118_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12163118_b_steel_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12163118_c_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/d/i/diastaroriginal_r12163118_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/p/o/pouch_r12163118_a_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R12163118",
          "Case Material: Ceramos™, Stainless Steel",
          "Case Diameter: 38.0 mm",
          "Movement Type: Automatic",
          "Functions: Date",
          "Weight: 126g"
        ],
        case:[
          "Diameter: 38.0 mm",
          "Thickness: 12.3 mm",
          "Case Material: Ceramos™, Stainless Steel",
          "Case Color: light",
          "Crown: Crown, Stainless Steel"
        ],
        movement:[
          "Movement Type: Automatic",
          "Functions: Date",
          "Caliber: R764",
          "Power Reserve: 80 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: Stainless Steel",
          "Bracelet Color: |",
          "Clasp: |, |"
        ]
      },
    story:{
      title:"DiaStar Original 60-Year Anniversary",
      image:"https://www.rado.com/media/sgecom_contentsystem/Campaigns/DiaStar_Alfredo_Haeberli/diastar-original-60th-anniversary-rich-hero-mobile-a.jpg",
      text:"Rado is proud to present the next chapter in the DiaStar success story – the DiaStar Original 60-Year Anniversary Edition. This time in another of Rado’s preferred materials: Ceramos™. This unique piece has been created in collaboration with the Swiss designer Alfredo Häberli. The goal was to revisit the model, with subtle but notable changes to mark its sixtieth anniversary, to keep the strong personality of its predecessor, while also adding the best and latest innovations."
    },
  gallery:[
    "https://www.rado.com/media/sgecom_contentsystem/Campaigns/DiaStar_Alfredo_Haeberli/diastar-original-alfredo-haeberli-image-carousel-a.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
    "https://www.rado.com/media/sgecom_contentsystem/Campaigns/DiaStar_Alfredo_Haeberli/diastar-original-alfredo-haeberli-image-carousel-d.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
    "https://www.rado.com/media/sgecom_contentsystem/Campaigns/DiaStar_Alfredo_Haeberli/diastar-original-alfredo-haeberli-image-carousel-f.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center"
  ] },

    { id:28, name:"Rado Captain Cook Automatic Chronograph-R32146208", price:524000, brand:"Rado", strap:"Fabric", dial:"Blue",
      description:"The Captain Cook Chronograph wears a characteristic box-shaped, scratch-resistant sapphire crystal with anti-reflective treatment on both faces. The thin, stylish 43 mm brushed bronze case features a polished blue high-tech ceramic inlay on the bezel, complementing the sunray blue dial. Inside, the new, thinner R801 automatic movement, with 37 jewels, five hands and 59 hours of power reserve thanks to an antimagnetic Nivachron™ hairspring, exceeds standard test requirements from 3 to 5 positions for higher accuracy.",
      images:["https://www.rado.com/media/catalog/product/c/a/captaincook_r32146208_nato1_sld_web_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32146208_wrist_m_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32146208_a_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32146208_b_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32146208_c_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/c/a/captaincook_r32146208_d_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R32146208",
          "Case Material: Bronze, High-Tech Ceramic, Titanium",
          "Case Diameter: 43.0 mm",
          "Movement Type: Automatic",
          "Functions: Date|Chronograph",
          "Weight: 100g"
        ],
        case:[
          "Diameter: 43.0 mm",
          "Thickness: 14.8 mm",
          "Case Material: Bronze, High-Tech Ceramic, Titanium",
          "Case Color: coloured",
          "Crown: Screwed Crown",
          "Caseback: Transparent sapphire case back"
        ],
        movement:[
          "Movement Type: Automatic",
          "Functions: Date|Chronograph",
          "Caliber: R801",
          "Power Reserve: 59 hours",
          "Accuracy: Movement tested in 5 position",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: Bronze, Fabric",
          "Bracelet Color: Blue||",
          "Buckle: |, Bronze|Bronze"
        ]
      },
    gallery:[
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/CC-Chronograph/captain-cook-chrono-bronze-image-slider-b.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/CC-Chronograph/captain-cook-chrono-bronze-image-slider-a.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/Campaigns/CC-Chronograph/captain-cook-chrono-bronze-image-slider-c.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center"
    ] },

    { id:29, name:"Rado Coupole Automatic Power Reserve-R22879325", price:197300, brand:"Rado", strap:"Leather", dial:"Brown",
      description:"The Coupole Classic Automatic takes the design of a traditional wristwatch and adds the distinctive Rado element of sapphire crystal, ensuring brilliant shine, easy readability and ultimate protection for the beautiful dials.",
      image:"https://www.rado.com/media/catalog/product/r/g/rgb_cat_coupole_772_3879_2_132_r22879325__2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
    specs:{
      global:[
        "Reference: R22879325",
        "Case Material: Stainless steel / PVD",
        "Case Diameter: 41.0 mm",
        "Movement Type: Automatic",
        "Functions: Date",
        "Weight: 80g"
      ],
      case:[
        "Diameter: 41.0 mm",
        "Thickness: 11.7 mm",
        "Case Material: Stainless steel / PVD",
        "Case Color: coloured"
      ],
      movement:[
        "Movement Type: Automatic",
        "Functions: Date",
        "Caliber: R772",
        "Power Reserve: 80 hours",
        "Accuracy: Movement tested in 5 position",
        "Balance Wheel: Antimagnetic Nivachron™ hairspring"
      ],
      bracelet:[
        "Bracelet Material: Leather XS/XL, Stainless steel / PVD",
        "Clasp: |, |"
      ]
    } },

    { id:30, name:"Rado True Square Undigital-R27075152", price:271300, brand:"Rado", strap:"Stainless Steel", dial:"Black",
      description:"In the middle of the digital age, the Japanese design duo YOY is giving one of Rado's best-known faces an update that is as contemporary as it is analogue. The True Square Undigital combines two real design icons. The angular bars of the digital display meet the square Rado ceramic watch. But not everything is as it seems at first glance… This watch is truly smart. And absolutely undigital.",
      images:["https://www.rado.com/media/catalog/product/r/g/rgb_cat_truesquare_yoy_763_6075_3_015_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_r27075152_wrist_b.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/7/6/763_6075_3_015_truesquareyoy_det4_r27075152_a_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truesquare_r27075152_wrist_a.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/7/6/763_6075_3_015_truesquareyoy_det1_r27075152_b_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/7/6/763_6075_3_015_truesquareyoy_det2_r27075152_c_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R27075152",
          "Case Material: High-Tech Ceramic, Titanium / PVD",
          "Case Diameter: 38.0 mm",
          "Movement Type: Automatic",
          "Weight: 120g"
        ],
        case:[
          "Diameter: 38.0 mm",
          "Thickness: 9.6 mm",
          "Case Material: High-Tech Ceramic, Titanium / PVD",
          "Case Color: dark",
          "Crown: Crown, High-Tech Ceramic"
        ],
        movement:[
          "Movement Type: Automatic",
          "Caliber: R763",
          "Power Reserve: 80 hours",
          "Balance Wheel: Antimagnetic Nivachron™ hairspring"
        ],
        bracelet:[
          "Bracelet Material: High-Tech Ceramic",
          "Bracelet Color: Black",
          "Clasp: 3-fold, Titanium"
        ]
      },
    gallery:[
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/true-square-yoy-undigital.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/true-square-yoy-undigital-a.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/true-square-yoy-undigital-b.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center"
    ] },

    { id:31, name:"Rado True Round Thinline Anima Limited Edition", price:345200, brand:"Rado", strap:"Stainless Steel", dial:"Green",
      description:"The True Thinline Anima is our interpretation of modern timekeeping. Limited to 2,020 pieces, the special edition made from olive green high-tech ceramic is lightweight and scratch-resistant. Transparent and complex. Ultra-thin and mechanical. The True Thinline Anima gives the zeitgeist a new face. And a soul.",
      images:["https://www.rado.com/media/catalog/product/r/g/rgb_cat_true_thinline_766_6112_03_031_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/r/truethinline_r27112312_wrist_m_u.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/t/ttl_0176661123031_r27112312_a_3.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/t/ttl_0176661123031_r27112312_b_3.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/t/ttl_0176661123031_r27112312_c_3.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R27112312",
          "Case Material: High-Tech Ceramic, Titanium",
          "Case Diameter: 40.0 mm",
          "Movement Type: Automatic",
          "Functions: Date",
          "Weight: 88g"
        ],
        case:[
          "Diameter: 40.0 mm",
          "Thickness: 9.0 mm",
          "Case Material: High-Tech Ceramic, Titanium",
          "Case Color: coloured",
          "Caseback: Transparent sapphire case back"
        ],
        movement:[
          "Movement Type: Automatic",
          "Functions: Date",
          "Caliber: R766",
          "Power Reserve: 72 hours"
        ],
        bracelet:[
          "Bracelet Material: High-Tech Ceramic, Titanium"
        ]
      },
    gallery:[
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/true-thinline-anima-4.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/true-thinline-anima.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center",
      "https://www.rado.com/media/sgecom_contentsystem/PDP_Images/true-thinline-anima-1.jpg?im=Resize=(0,0),aspect=fill;Crop=(0,0,0,0),gravity=Center"
    ] },

    { id:32, name:"Rado True Round Thinline-R27006912", price:229100, brand:"Rado", strap:"Stainless Steel", dial:"Green",
      description:"Inspired by nature and Rado’s partnership with the Grandi Giardini Italiani, the True Thinline Nature collection incorporates the very best of the True Thinline collection. With the three colours reflecting the logo of the Grandi Giardini Italiani and with three innovative new dial designs, the three versions represent earth, water and leaves.",
      images:["https://www.rado.com/media/catalog/product/r/g/rgb_cat_true_thinline_420_0006_3_091_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/t/ttl_0142000063091_r27006912_fcn_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/t/t/ttl_0142000063091_r27006912_feu_2.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R27006912",
          "Case Material: High-Tech Ceramic, Stainless steel / PVD, Titanium",
          "Case Diameter: 39.0 mm",
          "Movement Type: Quartz",
          "Weight: 84g"
        ],
        case:[
          "Diameter: 39.0 mm",
          "Thickness: 5.0 mm",
          "Case Material: High-Tech Ceramic, Stainless steel / PVD, Titanium",
          "Case Color: coloured"
        ],
        movement:[
          "Movement Type: Quartz",
          "Caliber: R420"
        ],
        bracelet:[
          "Bracelet Material: High-Tech Ceramic",
          "Bracelet Color: Green",
          "Clasp: 3-fold, Titanium"
        ]
      } },

    { id:33, name:"Rado HyperChrome Chronograph-R32259153", price:178800, brand:"Rado", strap:"Stainless Steel", dial:"Black",
      description:"Dynamic, sleek and sporty, the HyperChrome Chronograph is designed to look just as good with a business suit as it does with a casual outfit or even sports gear.The HyperChrome Chronograph delivers the functions you need with the style you want.",
      images:["https://www.rado.com/media/catalog/product/r/g/rgb_cat_hyperchrome_312_0259_3_015_4.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/c/hc_qc_0131202593015_a_3.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/c/hc_qc_0131202593015_b_3.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/y/hyperchrome_r32259153_wrist_m_a_1.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center",
        "https://www.rado.com/media/catalog/product/h/c/hc_qc_0131202593015_c_3.png?im=AspectCrop=(1300,1300),allowExpansion,location=(0.5,0.5);Resize=(1300,1300),aspect=fill;Crop=(0,0,1300,1300),gravity=Center"],
      specs:{
        global:[
          "Reference: R32259153",
          "Case Material: Stainless Steel",
          "Case Diameter: 44.9 mm",
          "Movement Type: Quartz",
          "Functions: Date|Chronograph",
          "Weight: 167g"
        ],
        case:[
          "Diameter: 44.9 mm",
          "Thickness: 11.7 mm",
          "Case Material: Stainless Steel",
          "Case Color: light",
          "Crown: Crown, Stainless Steel",
          "Caseback: Pressed, Stainless Steel"
        ],
        movement:[
          "Movement Type: Quartz",
          "Functions: Date|Chronograph",
          "Caliber: R312"
        ],
        bracelet:[
          "Bracelet Material: Stainless Steel, Titanium"
        ]
      } },

    { id:34, name:"Omega Speedmaster Moonwatch Professional", price:871400, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"White", 
      description:"The Speedmaster Moonwatch is one of the world’s most iconic timepieces. Having been a part of all six moon landings, the legendary chronograph is an impressive representation of the brand’s adventurous pioneering spirit. Presented on a polished-brushed bracelet, this 42 mm Moonwatch in stainless steel features sapphire crystal glass on the front as well as on the caseback. Inspired by the 4th generation Speedmaster style worn on the moon, it also includes an asymmetrical case, a white lacquered step dial with applied OMEGA logo and indexes, Moonwatch style hands, and the famous dot over 90 on the black anodised aluminium bezel ring. The watch is driven by the OMEGA Co-Axial Master Chronometer Calibre 3861, which powers the small seconds sub-dial, 30-minute recorder and 12-hour recorder, along with the central chronograph function.",
      images:["https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425004001-5bcb6e.png?w=700",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425004001-portrait-1-9eb5ba.png?w=976",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425004001-portrait-2-8dcf78.png?w=976",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425004001-portrait-8-1755ac.png?w=976",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425004001-portrait-10-04fc41.png?w=976"],
      specs:{
        global:[
          "Reference: 310.30.42.50.04.001",
          "Between lugs: 20 mm",
          "Lug-to-lug: 47.50 mm",
          "Thickness: 13.18 mm",
          "Case diameter: 42 mm",
          "Case: Steel",
          "Dial Color: White",
          "Crystal: Scratch‑resistant sapphire crystal with anti‑reflective treatment inside",
          "Water resistance: 5 bar (50 metres / 165 feet)",
          "Total product weight (approx.): 140g",
          "Calibre: Omega 3861",
          "Movement Type: Manual-Winding",
          "Power reserve: 50 hours"
        ],
        bracelet:[
          "Material: Steel",
          "Type of Clasp: Foldover clasp with comfort setting"
        ]
      } },

    { id:35, name:"Omega Seamaster Aqua Terra 150M", price:711800, rating:5, brand:"Omega", strap:"Stainless Steel", dial:"Black",
      description:"The Seamaster Aqua Terra is a superb tribute to OMEGA’s rich maritime heritage. This 41 mm model has a symmetrical stainless-steel case with a screw-in caseback featuring a wave-edged design. It has a lacquered black varnish dial with rhodium-plated diamond-polished OMEGA logo, and date window at 6 o'clock. The hands and hour markers, also rhodium-plated, are filled with white Super-LumiNova which emits a blue glow. The watch is presented on an integrated bracelet with polished central links and brushed external links and powered by OMEGA’s Co-Axial Master Chronometer calibre 8900, certified at the industry’s highest standard by the Swiss Federal Institute of Metrology (METAS).",
      images:["https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22010412101002-ceac31.png?w=700",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22010412101002-portrait-1-efbf9c.png?w=976",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22010412101002-portrait-2-811587.png?w=976",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22010412101002-portrait-3-d85672.png?w=976",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22010412101002-portrait-4-669e6c.png?w=976",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22010412101002-portrait-5-d3b8b9.png?w=976",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22010412101002-portrait-6-9c6948.png?w=976"],
      specs:{
        global:[
          "Reference: 220.10.41.21.01.002",
          "Between lugs: 20 mm",
          "Lug-to-lug: 48.00 mm",
          "Thickness: 13.40 mm",
          "Case diameter: 41 mm",
          "Case: Steel",
          "Dial colour: Black",
          "Crystal: Domed scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
          "Water resistance: 15 bar (150 meters / 500 feet)",
          "Total product weight (approx.): 148g",
          "Calibre: Omega 8900",
          "Movement type: Self winding",
          "Power reserve: 60 hours"
        ],
        bracelet:[
          "Material: Steel",
          "Type of Clasp: Foldover butterfly clasp with comfort setting"
        ]
      },
    story:{
      title:"Discover each size",
      image:"https://www.omegawatches.com/media/wysiwyg/SE-AT-BlackDial-Push.jpg",
      text:"This classic OMEGA style is available in three distinctive sizes. Explore the range of black dial watches and find your perfect fit. It’s a timeless choice with a modern lacquered finish."
    },
  reviews:[
    {
      name:"Aarush Mehta",
      rating:5,
      comment:"An exceptional timepiece. The ceramic finishing is flawless and feels incredibly premium on the wrist.",
      date:"12 Feb 2026"
    },
    {
      name:"Keshav Bansal",
      rating:5,
      comment:"The attention to detail is outstanding. The dial and case finishing reflect true Swiss craftsmanship.",
      date:"28 Jan 2026"
    },
    {
      name:"Yuvraj Verma",
      rating:4,
      comment:"Very refined and elegant watch. Subtle luxury that stands out in the right way.",
      date:"15 Feb 2026"
    },
    {
      name:"Armaan Khanna",
      rating:5,
      comment:"Absolutely stunning. The design and build quality justify the price completely.",
      date:"03 Mar 2026"
    }
  ]},
  {
    id:36,
    name:"Seamaster Aqua Terra 150M",
    price:748600,
    rating:4,
    brand:"Omega",
    strap:"Rubber",
    dial:"Turquoise",
    description:"The Seamaster Aqua Terra is a superb tribute to OMEGA’s rich maritime heritage. This 41 mm model has a symmetrical case in stainless steel and a bezel formed of brushed black ceramic. The lacquered turquoise dial offers a mesmerizing colour inspired by the ocean, and is accentuated with a black gradient effect, along with facetted hands and hour markers with a grey PVD treatment and white Super-Luminova. The OMEGA logo and date window are also grey PVD treated, matching the grey transferred wording, while the outer minute track is presented in turquoise. Comfort around the wrist is assured through the integrated black rubber strap, which includes turquoise stitching and a foldover clasp. On the inside, this watch is powered by OMEGA’s Co-Axial Master Chronometer Calibre 8900, certified at the industry’s highest standard by the Swiss Federal Institute of Metrology (METAS).",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22032412103001-d8a37b.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22032412103001-portrait-1-84dac9.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22032412103001-portrait-2-615551.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22032412103001-portrait-3-290a9b.jpg?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22032412103001-portrait-4-e5fdc3.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22032412103001-portrait-5-84ee59.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22032412103001-portrait-6-7c73f1.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 220.32.41.21.03.001",
        "Between lugs: 20 mm",
        "Lug to lug: 47.91 mm",
        "Thickness: 13.26 mm",
        "Case diameter: 41 mm",
        "Case: Steel",
        "Dial Colour: Turquoise",
        "Crystal: Domed scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
        "Water resistance: 15 bar (150 metres / 500 feet)",
        "Total product weight (approx.): 106 g",
        "Calibre: Omega 8900",
        "Movement type: Self winding",
        "Power reserve: 60 hours"
      ],
      bracelet:[
        "Strap Color: Black",
        "Strap type: Rubber strap",
        "Strap surface: Rubber",
        "Strap undersidde: Rubber",
        "Buckle type: Foldover clasp",
        "Buckle material: Stainless steel"
      ]
    },
    story:{
      title:"The advantages of this watch",
      image:"https://www.omegawatches.com/static/version1773211753/frontend/Magento/base/default/Reflet_CatalogProductPresentation/images/master-chronometer/background.png",
      text:"Inside this timepiece are the revolutionary components that guarantee the highest standards of performance. From the Co-Axial escapement for long-lasting precision, to the silicon balance spring for superior anti-magnetism, OMEGA has conquered every challenge that matters."
    },
    reviews:[
      {
        name:"Tanmay Verma",
        rating:5,
        comment:"A masterpiece. The watch feels balanced, luxurious, and extremely well-built.",
        date:"22 Feb 2026"
      },
      {
        name:"Nishant Arora",
        rating:4,
        comment:"Premium quality watch with a timeless design. Very satisfied with the purchase.",
        date:"18 Jan 2026"
      },
      {
        name:"Pranav Kapoor",
        rating:5,
        comment:"Omega has truly outdone itself. The ceramic build gives it a unique edge over other luxury watches.",
        date:"09 Mar 2026"
      },
      {
        name:"Dhruv Sethi",
        rating:5,
        comment:"The detailing is simply incredible. Looks even better in person than in pictures.",
        date:"25 Feb 2026"
      }
    ]
  },
  {
    id:37,
    name:"Omega Seamaster Diver 300M",
    price:699600,
    rating:5,
    brand:"Omega",
    strap:"Stainless Steel",
    dial:"Black",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-diver-300m-co-axial-master-chronometer-42-mm-21030422001010-b82f49.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-diver-300m-co-axial-master-chronometer-42-mm-21030422001010-portrait-1-b9f182.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-diver-300m-co-axial-master-chronometer-42-mm-21030422001010-portrait-2-3bc706.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-diver-300m-co-axial-master-chronometer-42-mm-21030422001010-portrait-3-576c22.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-diver-300m-co-axial-master-chronometer-42-mm-21030422001010-portrait-4-62c610.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-diver-300m-co-axial-master-chronometer-42-mm-21030422001010-portrait-5-c654fc.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 210.30.42.20.01.010",
        "Between lugs: 20 mm",
        "Lug-to-lug: 49.70 mm",
        "Thickness: 13.80 mm",
        "Case diameter: 42 mm",
        "Case: Steel",
        "Dial colour: Black",
        "Crystal: Domed, scratch‑resistant sapphire crystal with anti‑reflective treatment inside",
        "Water resistance: 30 bar (300 metres / 1000 feet)",
        "Total product weight (approx.): 154 g",
        "Calibre: Omega 8806",
        "Movement type: Self winding",
        "Power reserve: 55 hours"
      ],
      bracelet:[
        "Material: Steel",
        "Buckle type: Foldover clasp",
        "Buckle material: Stainless steel"
      ]
    },
    story:{
      title:"The advantages of this watch",
      image:"https://www.omegawatches.com/static/version1773211753/frontend/Magento/base/default/Reflet_CatalogProductPresentation/images/master-chronometer/background.png",
      text:"Inside this timepiece are the revolutionary components that guarantee the highest standards of performance. From the Co-Axial escapement for long-lasting precision, to the silicon balance spring for superior anti-magnetism, OMEGA has conquered every challenge that matters."
    },
    reviews:[
      {
        name:"Kartik Malhotra",
        rating:4,
        comment:"Elegant and sophisticated. A great addition to my collection.",
        date:"11 Feb 2026"
      },
      {
        name:"Lakshit Jain",
        rating:5,
        comment:"Feels like wearing a piece of art. The finishing and materials are top-notch.",
        date:"27 Feb 2026"
      },
      {
        name:"Raghav Batra",
        rating:5,
        comment:"Incredible craftsmanship. The watch instantly elevates your overall look.",
        date:"05 Mar 2026"
      },
      {
        name:"Shivam Khurana",
        rating:4,
        comment:"Very classy watch. The build quality and design are impressive.",
        date:"14 Feb 2026"
      }
    ]
  },
  {
    id:38,
    name:"Omega Seamaster Planet Ocean 600M",
    price:1399100,
    rating:5,
    brand:"Omega",
    strap:"Stainless Steel",
    dial:"Blue",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-6000m-co-axial-master-chronometer-45-5-mm-21530462103002-bbbb21.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-6000m-co-axial-master-chronometer-45-5-mm-21530462103002-portrait-1-f1a6d0.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-6000m-co-axial-master-chronometer-45-5-mm-21530462103002-portrait-2-ce97a6.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-6000m-co-axial-master-chronometer-45-5-mm-21530462103002-portrait-3-e3f114.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-6000m-co-axial-master-chronometer-45-5-mm-21530462103002-portrait-4-2f764b.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-6000m-co-axial-master-chronometer-45-5-mm-21530462103002-portrait-5-f1b92e.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-6000m-co-axial-master-chronometer-45-5-mm-21530462103002-portrait-6-ce6fff.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 215.30.46.21.03.002",
        "Between lugs: 22 mm",
        "Lug-to-lug: 51.90 mm",
        "Thickness: 18.12 mm",
        "Case diameter: 45.5 mm",
        "Case: O‑MEGASTEEL",
        "Dial colour: Blue",
        "Crystal: Domed, protuberant and scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
        "Water resistance: 600 bar (6000 metres / 20000 feet)",
        "Total product weight (approx.): 254 g",
        "Calibre: Omega 8912",
        "Movement type: Self winding",
        "Power reserve: 60 hours"
      ],
      bracelet:[
        "Material: O-MEGASTEEL",
        "Type of Clasp: Foldover clasp with comfort setting and diver extension"
      ]
    },
    story:{
      title:"Certified As A Divers’ Watch For Saturation Diving",
      image:"https://www.omegawatches.com/static/version1773211753/frontend/Omega/default/default/Reflet_PageBuilder/images/certified-divers-watch/image-desktop.png",
      text:"To guarantee the Ultra Deep’s ability as a divers’ watch for saturation diving, the timepiece has been tested to meet the ISO 6425:2018 standard. Nine tests are performed and include examinations for Visibility, Magnetic-Resistance, Temperature Cycling, Salt Spray, Shock-Resistance, Water-Resistance, Free-Fall Shock, Resistance of Attachments, and Saturation Diving. METAS certifies that the watch has been tested in conformity with the required criteria."
    },
    reviews:[
      {
        name:"Harshit Arora",
        rating:5,
        comment:"Absolutely worth the investment. The watch feels luxurious in every aspect.",
        date:"30 Jan 2026"
      },
      {
        name:"Devansh Mehra",
        rating:5,
        comment:"The ceramic case is beautifully executed. Omega’s signature style really shines here.",
        date:"21 Feb 2026"
      },
      {
        name:"Anirudh Sharma",
        rating:4,
        comment:"A very refined timepiece. Great balance between modern and classic design.",
        date:"08 Mar 2026"
      },
      {
        name:"Tushar Verma",
        rating:5,
        comment:"Superb watchmaking. The detailing and finishing are flawless.",
        date:"19 Feb 2026"
      }
    ]
  },
  {
    id:39,
    name:"Omega Seamaster Railmaster",
    price:589100,
    rating:5,
    brand:"Omega",
    strap:"Stainless Steel",
    dial:"Grey",
    description:"The original OMEGA Railmaster was launched in 1957 for professionals working on the railways. For this modern update, OMEGA has retained that same timeless look while updating the design with a new colour and a modern standard of precision. The symmetrical 38 mm case is brushed and polished, and is presented on an integrated bracelet that includes an easy comfort setting, as well as brushed and polished links. In keeping with the original Railmaster’s easy-to-read display, the dial of this model is grey with a black gradient, and features large numerals and hour markers in white Super-LumiNova. This watch continues the Railmaster’s legacy of anti-magnetism, courtesy of the Co-Axial Master Chronometer Calibre 8806. The movement is resistant to magnetism up to 15,000 gauss, and can be viewed through the transparent sapphire crystal on the caseback.",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-railmaster-co-axial-master-chronometer-38-mm-23510382006001-128bc3.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-railmaster-co-axial-master-chronometer-38-mm-23510382006001-portrait-1-e1e897.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-railmaster-co-axial-master-chronometer-38-mm-23510382006001-portrait-2-579ce3.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-railmaster-co-axial-master-chronometer-38-mm-23510382006001-portrait-3-45f911.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-railmaster-co-axial-master-chronometer-38-mm-23510382006001-portrait-4-69fbd7.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-railmaster-co-axial-master-chronometer-38-mm-23510382006001-portrait-5-4f5ac1.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-railmaster-co-axial-master-chronometer-38-mm-23510382006001-portrait-6-dc496f.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 235.10.38.20.06.001",
        "Between lugs: 19 mm",
        "Lug-to-lug: 44.92 mm",
        "Thickness: 12.36 mm",
        "Case diameter: 38 mm",
        "Case: Steel",
        "Dial colour: Grey",
        "Crystal: Domed scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
        "Water resistance: 15 bar (150 metres / 500 feet)",
        "Total product weight (approx.): 136 g",
        "Calibre: Omega 8806",
        "Movement type: Self winding",
        "Power reserve: 55 hours"
      ],
      bracelet:[
        "Material: Steel",
        "Type of clasp: Foldover butterfly clasp with comfort setting"
      ]
    },
    story:{
      title:"The advantages of this watch",
      image:"https://www.omegawatches.com/static/version1773211753/frontend/Magento/base/default/Reflet_CatalogProductPresentation/images/master-chronometer/background.png",
      text:"Inside this timepiece are the revolutionary components that guarantee the highest standards of performance. From the Co-Axial escapement for long-lasting precision, to the silicon balance spring for superior anti-magnetism, OMEGA has conquered every challenge that matters."
    },
    reviews:[
      {
        name:"Rohit Chawla",
        rating:5,
        comment:"The watch feels extremely premium and well-crafted. Highly recommended",
        date:"02 Mar 2026"
      },
      {
        name:"Varun Batra",
        rating:4,
        comment:"Minimal yet luxurious design. Perfect for formal wear",
        date:"24 Jan 2026"
      },
      {
        name:"Sarthak Kapoor",
        rating:5,
        comment:"A statement piece. The quality and elegance are unmatched",
        date:"10 Feb 2026"
      },
      {
        name:"Aman Sethi",
        rating:5,
        comment:"Truly a high-end watch. The comfort and finishing are exceptional."
      }
    ]
  },
  {
    id:40,
    name:"Omega Speedmaster First OMEGA in Space",
    price:846800,
    rating:5,
    brand:"Omega",
    strap:"Stainless Steel",
    dial:"Blue",
    description:"On October 3rd, 1962, the Speedmaster CK 2998 became the first OMEGA worn in space, when the astronaut Walter Schirra wore his personal model on the Sigma 7 mission of the Mercury programme. This updated version is a tribute to that pioneering timepiece and captures the same 2nd generation Speedmaster style in modern form. The 39.70 mm case is crafted in polished and brushed stainless steel and features a “flat links” bracelet with OMEGA’s patented comfort release adjustment system. The bezel ring is presented in black aluminium and includes the legendary tachymeter scale with an emblematic “Dot Over Ninety”. Beneath the brand new hesalite-like form sapphire crystal, the grey-blue dial is CVD coated, to replicate the tone of some CK 2998 watches produced in the 1960s. Along with indexes and hour/minute “Alpha” hands that are filled with vintage Super-LumiNova, the central seconds “Baton” hand is white varnished to match the transferred markings. Subdials include a 30-minute recorder at 3H, a 12-hour recorder at 6H, and a small-seconds display at 9H. A vintage OMEGA logo is applied on the dial, as well as on the crown, while the caseback features the famous Seahorse medallion, and the engravings, “THE FIRST OMEGA IN SPACE” and “OCTOBER 3, 1962”. The watch is driven by the Co-Axial Master Chronometer Calibre 3861, which is the most up-to-date version of the Calibre 321 worn by astronauts in space. Each watch is delivered inside a special presentation box with a “LEGENDARY MOONWATCH” leaflet inside.",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-first-omega-in-space-co-axial-master-chronometer-chronograph-39-7-mm-31030405006001-ee9450.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-first-omega-in-space-co-axial-master-chronometer-chronograph-39-7-mm-31030405006001-portrait-1-18e1af.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-first-omega-in-space-co-axial-master-chronometer-chronograph-39-7-mm-31030405006001-portrait-2-e6ea9a.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-first-omega-in-space-co-axial-master-chronometer-chronograph-39-7-mm-31030405006001-portrait-3-59c7e5.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-first-omega-in-space-co-axial-master-chronometer-chronograph-39-7-mm-31030405006001-portrait-4-d9c148.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-first-omega-in-space-co-axial-master-chronometer-chronograph-39-7-mm-31030405006001-portrait-6-2c55cf.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-first-omega-in-space-co-axial-master-chronometer-chronograph-39-7-mm-31030405006001-portrait-8-ced02d.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 310.30.40.50.06.001",
        "Between lugs: 19 mm",
        "Lug-to-lug: 48.00 mm",
        "Thickness: 13.38 mm",
        "Case diameter: 39.7 mm",
        "Case: Steel",
        "Dial colour: Blue - Grey",
        "Crystal: Hesalite‑like form, scratch‑resistant sapphire crystal with anti‑reflective treatment inside",
        "Water resistance: 5 bar (50 metres / 165 feet)",
        "Total product weight (approx.): 133 g",
        "Calibre: Omega 3861",
        "Movement type: Manual‑winding",
        "Power reserve: 50 hours"
      ],
      bracelet:[
        "Material: Steel",
        "Type of Clasp: Foldover butterfly clasp with comfort setting"
      ]
    },
    story:{
      title:"First OMEGA in Space",
      image:"https://www.omegawatches.com/media/wysiwyg/Mission_Sigma_7-1-3.jpg",
      text:"Astronaut Walter Schirra’s 1962 mission took OMEGA to space for the first time. This legendary Speedmaster returns, reimagined for a new generation. A tribute to the original featuring the “Dot Over Ninety” and vintage OMEGA logo, with a new sapphire crystal that recreates the classic domed shape of the 1962 model."
    },
    reviews:[
      {
        name:"Kunal Arora",
        rating:5,
        comment:"An outstanding timepiece. The ceramic finish and overall build quality are truly impressive.",
        date:"13 Mar 2026"
      },
      {
        name:"Ritesh Khanna",
        rating:4,
        comment:"Very elegant design. It feels premium and looks even better in person.",
        date:"01 Mar 2026"
      },
      {
        name:"Sahil Verma",
        rating:5,
        comment:"Exceptional craftsmanship. The detailing on the dial is simply beautiful.",
        date:"17 Feb 2026"
      },
      {
        name:"Naman Kapoor",
        rating:5,
        comment:"A perfect blend of luxury and performance. The watch feels incredibly refined.",
        date:"26 Feb 2026"
      }
    ]
  },
  {
    id:41,
    name:"Omega Speedmaster Dark Side of the Moon",
    price:1570900,
    rating:5,
    brand:"Omega",
    strap:"Fabric",
    dial:"Grey",
    description:"Honouring OMEGA’s legacy of space exploration, this Speedmaster Grey Side of the Moon features a 44.25 mm case in polished-brushed grey ceramic with a plasma treatment. The brushed bezel is also made from grey ceramic and features a laser-engraved tachymeter scale that is filled with white Super-LumiNova. Beneath the front sapphire crystal, OMEGA’s connection to the moon is celebrated via the specially decorated movement, which is laser-ablated on the main plate and bridges to represent the moon’s surface. The near side can be seen on the skeletonized grey anodised aluminium dial, while the far side can be seen through the caseback. The design includes a small-seconds display at 9H, a 30-minute recorder at 3H, and a 12-hour recorder at 6H. The Moonwatch style hands and bevelled indexes are all greyed and filled with white Super-LumiNova (green emission). The specially decorated movement is the OMEGA Co-Axial Master Chronometer Calibre 3869, while the engravings on the caseback include the quote, THE MOON IS ESSENTIALLY GREY, which is attributed to Command Module Pilot, Jim Lovell, during the Apollo 8 mission. The watch is worn on a grey nylon fabric strap with black rubber lining, a ceramic foldover clasp and ceramised titanium frame-spring folders.",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-dark-side-of-the-moon-co-axial-master-chronometer-chronograph-44-25_mm-31092445006001-713efa.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-dark-side-of-the-moon-co-axial-master-chronometer-chronograph-44-25_mm-31092445006001-portrait-1-511a5a.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-dark-side-of-the-moon-co-axial-master-chronometer-chronograph-44-25_mm-31092445006001-portrait-2-56e459.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-dark-side-of-the-moon-co-axial-master-chronometer-chronograph-44-25_mm-31092445006001-portrait-4-d88278.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-dark-side-of-the-moon-co-axial-master-chronometer-chronograph-44-25_mm-31092445006001-portrait-5-7786da.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-dark-side-of-the-moon-co-axial-master-chronometer-chronograph-44-25_mm-31092445006001-portrait-6-dfc626.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-dark-side-of-the-moon-co-axial-master-chronometer-chronograph-44-25_mm-31092445006001-portrait-7-7bbe57.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 310.92.44.50.06.001",
        "Between lugs: 21 mm",
        "Lug-to-lug: 50.00 mm",
        "Thickness 12.97 mm",
        "Case diameter: 44.25 mm",
        "Case: Grey ceramic",
        "Dial colour: Grey",
        "Crystal: Scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
        "Water resistance: 5 bar (50 metres / 165 feet)",
        "Total product weight (approx.): 94 g",
        "Calibre: OMEGA 3869 Grey Edition",
        "Movement type: Manual-winding",
        "Power reserve: 50 hours"
      ],
      bracelet:[
        "Strap colour: Grey",
        "Strap type: Coated nylon fabric strap",
        "Strap surface: Reinforced fabric",
        "Strap underside: Rubber",
        "Buckle type: Foldover clasp",
        "Buckle material: Ceramic"
      ]
    },
    story:{
      title:"Grey Side of the Moon",
      image:"https://www.omegawatches.com/media/wysiwyg/PushBlock-31092445006001-large.jpg",
      text:"See the lunar landscapes come alive. Wear Apollo 8’s historic achievement through space-proven precision. Explore the Grey Side of the Moon."
    },
    reviews:[
      {
        name:"Mohit Sethi",
        rating:4,
        comment:"Great build quality and a very classy design. Slightly on the heavier side, but expected at this level.",
        date:"07 Mar 2026"
      },
      {
        name:"Anshul Bansal",
        rating:5,
        comment:"The finishing is flawless. You can instantly feel the luxury the moment you wear it.",
        date:"20 Feb 2026"
      },
      {
        name:"Rahul Khurana",
        rating:5,
        comment:"Absolutely love the ceramic case. It gives the watch a very distinctive and modern look.",
        date:"11 Mar 2026"
      },
      {
        name:"Varun Mehta",
        rating:4,
        comment:"Very sophisticated piece. Perfect for both business and formal occasions.",
        date:"29 Jan 2026"
      }
    ]
  },
  {
    id:42,
    name:"Omega Speedmaster 38",
    price:5295400,
    rating:5,
    brand:"Omega",
    strap:"Stainless Steel",
    dial:"Green",
    description:"The Speedmaster 38 mm collection has been crafted with simplicity, size, and colour in mind, yet still retains the look and heritage of OMEGA’s most famous chronograph. This model, cased in fully polished 18K Moonshine™ Gold, has a bezel set with 52 diamonds, and a polished crown set with a single diamond. The green PVD dial includes horizontal oval subdials with silvery coating and a vertical oval date window at 6 o’clock. The hour/minute hands, in diamond-polished18K Moonshine™ Gold, are filled with white Super-LumiNova which emits a green glow. The watch has a polished and brushed 18K Moonshine™ Gold bracelet with OMEGA’s patented comfort release adjust system. Its screw-in caseback is stamped with a Seahorse medallion. Providing the power is the OMEGA Co-Axial Calibre 3330.",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-38-co-axial-chronometer-chronograph-38-mm-32455385060001-270c82.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-38-co-axial-chronometer-chronograph-38-mm-32455385060001-portrait-1-94d7c6.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-38-co-axial-chronometer-chronograph-38-mm-32455385060001-portrait-2-917b22.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-38-co-axial-chronometer-chronograph-38-mm-32455385060001-portrait-3-ca12fb.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-38-co-axial-chronometer-chronograph-38-mm-32455385060001-portrait-4-2bd935.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-38-co-axial-chronometer-chronograph-38-mm-32455385060001-portrait-7-b16c5b.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 324.55.38.50.60.001",
        "Between lugs: 18 mm",
        "Lug-to-lug: 44.96 mm",
        "Thickness: 14.73 mm",
        "Case diameter: 38 mm",
        "Case: Moonshine™ gold",
        "Dial colour: Green",
        "Crystal: Scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
        "Water resistance: 10 bar (100 meters / 330 feet",
        "Total product weight (approx.): 211 g",
        "Calibre: Omega 3330",
        "Movement type: Self winding",
        "Power reserve: 52 hours"
      ],
      bracelet:[
        "Material: Moonshine™ gold",
        "Type of clasp: Foldover clasp"
      ]
    },
    gallery:[
        "https://www.omegawatches.com/media/wysiwyg/32455385060001-KV-1_3.jpg",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-38-co-axial-chronometer-chronograph-38-mm-32455385060001-portrait-5-d7cd4f.png?w=976",
        "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-38-co-axial-chronometer-chronograph-38-mm-32455385060001-portrait-6-191e4e.png?w=976"
      ],
      reviews:[
        {
          name:"Adarsh Jain",
          rating:4,
          comment:"A beautifully crafted watch. The quality and detailing are top-notch.",
          date:"04 Mar 2026"
        },
        {
          name:"Vivek Arora",
          rating:5,
          comment:"This watch truly stands out. The design and finishing are exceptional.",
          date:"16 Feb 2026"
        },
        {
          name:"Akshay Malhotra",
          rating:4,
          comment:"Premium feel and solid construction. Definitely a luxury watch worth considering.",
          date:"08 Mar 2026"
        },
        {
          name:"Karan Batra",
          rating:5,
          comment:"A masterpiece from Rado. The attention to detail is incredible.",
          date:"23 Feb 2026"
        }
      ]
  },
  {
    id:43,
    name:"Omega Speedmaster Two Counters Racing",
    price:1030900, 
    rating:4, 
    brand:"Omega", 
    strap:"Stainless Steel", 
    dial:"Black",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-racing-co-axial-master-chronometer-chronograph-44-25-mm-32930445101002-abfe3f.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-racing-co-axial-master-chronometer-chronograph-44-25-mm-32930445101002-portrait-1-0bc3ed.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-racing-co-axial-master-chronometer-chronograph-44-25-mm-32930445101002-portrait-2-034f17.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-racing-co-axial-master-chronometer-chronograph-44-25-mm-32930445101002-portrait-3-658149.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-racing-co-axial-master-chronometer-chronograph-44-25-mm-32930445101002-portrait-4-6e7996.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 329.30.44.51.01.002",
        "Between lugs: 21 mm",
        "Lug-to-lug: 50.00 mm",
        "Thickness: 14.92 mm",
        "Case diameter: 44.25 mm",
        "Case: Steel",
        "Dial colour: Black",
        "Crystal: Domed scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
        "Water resistance: 5 bar (50 metres / 165 feet)",
        "Total product weight (approx.): 185 g",
        "Calibre: Omega 9900",
        "Movement type: Self winding",
        "Power reserve: 60 hours"
      ],
      bracelet:[
        "Material: Steel",
        "Type of Clasp: Foldover clasp with comfort setting"
      ]
    },
    reviews:[
      {
        name:"Rohit Mehra",
        rating:5,
        comment:"The dial design is stunning. It catches attention without being too flashy.",
        date:"14 Mar 2026"
      },
      {
        name:"Pankaj Verma",
        rating:4,
        comment:"Very refined watch. Slightly expensive, but the quality justifies it.",
        date:"05 Feb 2026"
      },
      {
        name:"Sumit Khanna",
        rating:5,
        comment:"Superb craftsmanship. The watch feels extremely premium on the wrist.",
        date:"27 Jan 2026"
      },
      {
        name:"Gaurav Sethi",
        rating:5,
        comment:"A true luxury timepiece. The finishing and materials are outstanding.",
        date:"09 Mar 2026"
      }
    ]
  },
  {
    id:44, 
    name:"Speedmaster X‑33 Marstimer", 
    price:679500, rating:5, 
    brand:"Omega", 
    strap:"Stainless Steel", 
    dial:"Black", 
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-x-33-marstimer-chronograph-45-mm-31890457901003-381f1e.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-x-33-marstimer-chronograph-45-mm-31890457901003-portrait-1-ccd07d.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-x-33-marstimer-chronograph-45-mm-31890457901003-portrait-2-b51f6b.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-x-33-marstimer-chronograph-45-mm-31890457901003-portrait-6-0d7dbb.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 318.90.45.79.01.003",
        "Between lugs: 20 mm",
        "Lug-to-lug: 48.50 mm",
        "Thickness: 14.89 mm",
        "Case diameter: 45 mm",
        "Case: Titanium",
        "Dial colour: Black",
        "Crystal: Domed scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
        "Water resistance: 3 bar (30 metres / 100 feet)",
        "Total product weight (approx.): 112 g",
        "Calibre: OMEGA 5622",
        "Movement type: Quartz",
        "Battery life: 24 months",
        "Battery type: CR2320 ‑ 3 v",
      ],
      movement:[
        "Calibre Omega 5622",
        "Highly precise, thermo‑compensated, multi‑functional quartz movement with special functions developed, tested and qualified by the European Space Agency (ESA). Calibrated to power multiple digital and analogue displays. Analogue functions include hours, minutes and seconds. Digital functions track time zones and date on Earth and Mars. The Mars functions can track the rover’s mission on the red planet, while the addition of a solar compass allows the watch to find true north on both Earth and Mars. Also included are traditional Speedmaster Skywalker X33 functions, such as MET (Mission Elapsed Time), PET (Phase Elapsed Time), Alarms and perpetual calendar."
      ],
      bracelet:[
        "Material: Titanium",
        "Type of Clasp: Foldover clasp"
      ]
    },
    gallery:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-x-33-marstimer-chronograph-45-mm-31890457901003-portrait-3-f29714.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-x-33-marstimer-chronograph-45-mm-31890457901003-portrait-4-7021f0.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-x-33-marstimer-chronograph-45-mm-31890457901003-portrait-5-605eb3.png?w=976"
    ],
    story:{
      title:"OMEGA made for Mars",
      image:"https://www.omegawatches.com/media/wysiwyg/img-PushBlock-SP-X33-Marstimer-large_10.jpg",
      text:"Take the next giant leap. Discover OMEGA’s Speedmaster X-33 Marstimer, made in conjunction with the European Space Agency (ESA). Cased in grade 2 titanium, OMEGA’s unique 45 mm chronograph tracks time on Earth and Mars – and allows you to find true north down here and up there."
    },
  },
  {
    id:45, 
    name:"Omega Constellation Globemaster", 
    price:994100, 
    rating:5, 
    brand:"Omega", 
    strap:"Leather", 
    dial:"Grey",
    description:"The Globemaster is already a legendary name in the OMEGA family. Now it has been updated to become the world's first Master Chronometer, further enhancing its reputation within the watchmaking industry. For this 41.00 mm model, the stainless steel case features a hard metal (tungsten carbide) bezel. The caseback includes a Central Observatory medallion set in scratch-resistant sapphire crystal. The sun-brushed grey ~Pie Pan~ dial is reminiscent of the first 1952 Constellation model. Each of its facets includes a month of the year in keeping with the Annual Calendar function. There is a blued Constellation star and OMEGA logo, and blued facetted hands and indexes which have been filled with Super-LumiNova. This watch has a blue leather strap and is driven by OMEGA's Co-Axial Master Chronometer Annual Calendar Calibre 8922, featuring revolutionary anti-magnetic technology.",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-globemaster-co-axial-master-chronometer-annual-calendar-41-mm-13033412206001-af0cb9.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-globemaster-co-axial-master-chronometer-annual-calendar-41-mm-13033412206001-portrait-1-2f7925.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-globemaster-co-axial-master-chronometer-annual-calendar-41-mm-13033412206001-portrait-2-fd678f.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-globemaster-co-axial-master-chronometer-annual-calendar-41-mm-13033412206001-portrait-3-a63c2d.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-globemaster-co-axial-master-chronometer-annual-calendar-41-mm-13033412206001-portrait-4-e44da8.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 130.33.41.22.06.001",
        "Between lugs: 20 mm",
        "Lug-to-lug: 50.10 mm",
        "Thickness: 14.59 mm",
        "Case diameter: 41 mm",
        "Case: Steel",
        "Dial colour: Grey",
        "Crystal: Domed scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
        "Water resistance: 10 bar (100 metres / 330 feet)",
        "Watch size: Gents",
        "Total product weight (approx.): 114 g",
        "Calibre: Omega 8922",
        "Movement type: Self winding",
        "Power reserve: 55 hours"
      ],
      bracelet:[
        "Strap colour: Blue",
        "Strap type: Leather strap",
        "Strap surface: Alligator leather",
        "Strap underside: Calf leather",
        "Buckle type: Foldover clasp",
        "Buckle material: Stainless Steel"
      ]
    },
    story:{
      title:"Annual Calander Collection",
      image:"https://www.omegawatches.com/media/catalog/category/backpp-Globemaster-Annual_Calendar-large-v1.png?w=1000"
    },
  },
  {
    id:46, 
    name:"Omega Constellation", 
    price:1043200, 
    rating:5, 
    brand:"Omega", 
    strap:"Stainless Steel", 
    dial:"Grey", 
    description:"Since 1952, the OMEGA Constellation has been inspired by the precise movement of the stars. For this special model, that stellar theme is taken one step further, with the introduction of a captivating meteorite dial. The 41 mm watch is presented with a case and mono-rang bracelet created from stainless steel, with signature Constellation features including the polished claws, half-moon facets, and Liquidmetal™ Roman numerals on a black ceramic bezel. The astonishing dial is formed from a genuine piece of iron meteorite, which has been given a rhodium-grey galvanic colour treatment. The natural pattern within the meteorite is unique to each model, meaning that no two dials are ever the same. It is completed with a date window at 6H, along with black PVD treated hands, indexes, and Constellation star. Behind the sapphire crystal on the caseback, this impressive watch is driven by the Co-Axial Master Chronometer Calibre 8900, guaranteeing the highest standards of precision, performance and magnetic resistance, as certified by the Swiss Federal Institute of Metrology (METAS).",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-co-axial-master-chronometer-41-mm-13130412199001-76628d.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-co-axial-master-chronometer-41-mm-13130412199001-portrait-1-c18dca.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-co-axial-master-chronometer-41-mm-13130412199001-portrait-4-191238.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-co-axial-master-chronometer-41-mm-13130412199001-portrait-6-017569.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-co-axial-master-chronometer-41-mm-13130412199001-portrait-8-50ea82.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 131.30.41.21.99.001",
        "Lug-to-lug: 44.00 mm",
        "Thickness: 13.40 mm",
        "Case diameter: 41 mm",
        "Case: Steel",
        "Dial colour: Grey",
        "Crystal: Domed scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
        "Water resistance: 5 bar (50 metres / 165 feet)",
        "Total product weight (approx.): 172 g",
        "Calibre: Omega 8900",
        "Movement type: Self winding",
        "Power reserve: 60 hours"
      ],
      bracelet:[
        "Material: Steel",
        "Type of clasp: Foldover butterfly clasp with comfort setting"
      ]
    },
    gallery:[
      "https://www.omegawatches.com/media/wysiwyg/13130412199001_colour_technology.jpg",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-co-axial-master-chronometer-41-mm-13130412199001-portrait-2-d454b3.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-co-axial-master-chronometer-41-mm-13130412199001-portrait-3-0c3b1c.png?w=976"
    ],
    story:{
      title:"Colour Technology",
      image:"https://www.omegawatches.com/media/wysiwyg/13130412199001_colour_technology.jpg",
      text:"To further enhance the look of each dial, OMEGA has employed its most advanced colour technologies, such as PVD and galvanic treatments. This innovative approach means that a wide variety of captivating options are available."
    },
  },
  {
    id:47, 
    name:"Omega De Ville Prestige", 
    price:1190400, rating:5, brand:"Omega", 
    strap:"Stainless Steel", 
    dial:"Green",
    description:"The De Ville Prestige is renowned as one of OMEGA’s most classic and sophisticated collections. A timeless choice since 1994, today’s models offer a range of materials and colours to suit every occasion. This 42 mm watch is crafted in stainless steel and 18K yellow gold. Its unique design includes a domed, sun-brushed PVD green dial, with a railway minute track on the outer zone, along with hour markers that alternate between Roman numerals and cabochons. The dial's most distinctive feature is its date ring in a satin finish.The date is displayed by a central, crescent moon hand in PVD yellow gold, which indicates the current day on a ring of silver Arabic numerals. Presented on a stainless steel and 18K yellow gold bracelet, this De Ville Prestige is powered by the Co-Axial Master Chronometer Calibre 8936, which can be viewed through the sapphire crystal on the caseback",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-prestige-co-axial-master-chronometer-date-hand-42-mm-43420422210001-0e91d6.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-prestige-co-axial-master-chronometer-date-hand-42-mm-43420422210001-portrait-1-662091.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-prestige-co-axial-master-chronometer-date-hand-42-mm-43420422210001-portrait-2-afc521.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-prestige-co-axial-master-chronometer-date-hand-42-mm-43420422210001-portrait-3-647e0a.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 434.20.42.22.10.001",
        "Between lugs: 19 mm",
        "Lug-to-lug: 48.95 mm",
        "Thickness: 12.27 mm",
        "Case diameter: 42 mm",
        "Case: Steel ‑ yellow gold",
        "Dial colour: Green",
        "Crystal: Domed, scratch‑resistant sapphire crystal with anti‑reflective treatment inside",
        "Water resistance: 3 bar (30 metres / 100 feet)",
        "Total product weight (approx.): 136 g",
        "Calibre: OMEGA 8936",
        "Movement type: Self winding",
        "Power reserve: 60 hours"
      ],
      bracelet:[
        "Material: Steel - yellow gold",
        "Type of Clasp: Butterfly clasp"
      ]
    },
  },
  {
    id:48, 
    name:"Omega De Ville Tourbillon", 
    price:22648000, 
    rating:5, 
    brand:"Omega", 
    strap:"Leather", 
    dial:"Black",
    description:"Handcrafted by a select group of horologists at OMEGA’s Atelier Tourbillon in Switzerland, this extraordinary timepiece is OMEGA’s first-ever manual winding central tourbillon to be Master Chronometer certified. Cased in a blend of 18K Sedna™ gold and 18K Canopus Gold™, it features an 18K Sedna™ gold bezel and a sun-brushed dial in the same lustrous material treated with black PVD. Its indexes, polished minute and hour hands are in applied 18K Sedna™ gold. An 18K Sedna™ gold polished seconds hand is set in the tourbillon titanium bridge. The crown, also in polished 18K Sedna™ gold, features a Ω set in 18K Canopus Gold™. Presented on a black leather strap with polished 18K Sedna™ gold buckle, this exceptional example of the watchmaker's art looks sensational from all angles, as the sapphire crystal caseback allows a view of the 18K Sedna™ gold movement: OMEGA’s Co-Axial Master Chronometer Calibre 2640.",
    images:[
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-tourbillon-co-axial-master-chronometer-43-mm-52953432201001-543ad1.png?w=700",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-tourbillon-co-axial-master-chronometer-43-mm-52953432201001-portrait-1-069e28.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-tourbillon-co-axial-master-chronometer-43-mm-52953432201001-portrait-2-7f0aaa.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-tourbillon-co-axial-master-chronometer-43-mm-52953432201001-portrait-3-483b85.png?w=976",
      "https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-tourbillon-co-axial-master-chronometer-43-mm-52953432201001-portrait-4-b246e8.png?w=976"
    ],
    specs:{
      global:[
        "Reference: 529.53.43.22.01.001",
        "Between lugs: 21 mm",
        "Lug-to-lug: 49.20 mm",
        "Thickness: 12.71 mm",
        "Case diameter: 43 mm",
        "Case: Sedna™ gold ‑ Canopus Gold™",
        "Dial colour: Black",
        "Crystal: Domed scratch‑resistant sapphire crystal with anti‑reflective treatment on both sides",
        "Water resistance: 3 bar (30 metres / 100 feet)",
        "Total product weight (approx.): 124 g",
        "Calibre: Omega 2640",
        "Movement type: Manual-winding",
        "Power reserve: 72 hours"
      ],
      bracelet:[
        "Strap color: Black",
        "Strap type: Leather strap",
        "Strap surface: Alligator leather",
        "Strap underside: Non-grained alligator leather",
        "Buckle type: Pin buckle",
        "Buckle material: Sedna™ Gold ‑ Canopus Gold™"
      ]
    },
    story:{
      title:"THE FIRST MASTER CHRONOMETER TOURBILLON",
      image:"https://www.omegawatches.com/media/wysiwyg/Push-catalogue-DV-Tourbillon-800x640.jpg",
      text:"Handcrafted by a select group of horologists in Switzerland, this beautiful numbered edition with 18K Sedna™ gold movement is the first manual-winding central tourbillon to be Master Chronometer certified and a stunning tribute to the watchmaker's art."
    },
    gallery:[
      "https://www.omegawatches.com/media/catalog/category/img-header-DV-Tourbillon-Desktop-right.jpg",
      "https://www.omegawatches.com/media/wysiwyg/PP_DV_Tourbillon_MC_52953432201001_cage_large.jpg",
      "https://www.omegawatches.com/media/wysiwyg/PP_DV_Tourbillon_MC_52953432201001_triptyque2_v1.jpg"
    ],
  },
  {
    id:49,
    name:"Tissot Visodate 39mm",
    price:88000,
    rating:4,
    brand:"Tissot",
    strap:"Leather",
    dial:"Silver",
    description:"The Visodate is coming back in a new 39mm version. The watch re-emerges as a graceful continuation of its legacy, an honest, reliable timepiece designed to accompany everyday moments with the same authentic character that has shaped its identify for generations. Its see-through case back reveals the refined mechanics of the Powermatic 80 movement offering up to 80 hours of autonomy. Dauphine hands coated with Super-LumiNova ensure confident readability in low light. Discover this silver-toned dial version with gold-colored indexes and a quick release brown leather strap embossed with a crocodile pattern, for a traditional elegance.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw484c223d/product-pictures/99e26380-0e9b-4b30-b135-88fa2f8b9c9e_T157-407-16-031-00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw21ca6da9/product-pictures/a07219a8-0972-4c52-9838-d491ef7943a5_T157-407-16-031-00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw4f4089c6/product-pictures/7240ea6b-4604-449d-853c-6d94df7943f6_T157-407-16-031-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw39241a8d/product-pictures/0edf00e3-be9f-4c36-a9ea-3cc1ed4734b8_T600-051-840_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwa8bac428/product-pictures/055acfc0-6337-4f47-8109-8ba914e0e079_T157-407-16-031-00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwdb1099ec/product-pictures/9aa15b87-ac80-48ea-b78a-25b2d09ebe45_T157-407-16-031-00_AMB.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1574071603100",
        "Collection: Classic traditional",
        "Weight: 62.00",
        "Warranty: 2 years",
        "Country of manufacture: Switzerland"
      ],
      case:[
        "Length: 39.00",
        "Width: 39.00",
        "Thickness: 10.45",
        "Lugs: 20.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference shape: Round",
        "Case material: 316L stainless steel case",
        "Case options: See-through caseback",
        "Crystal: Domed scratch-resistant sapphire crystal with antireflective coating"
      ],
      movement:[
        "Energy: Automatic",
        "Movement: Swiss automatic",
        "Power reserve: 80 hours",
        "Functions: Patented Nivachron balance spring",
        "Fonction: HMSD (Hour, Minute, Second, Date)",
        "Caliber: 11 1/2'''",
        "Diameter: 25,6"
      ],
      bracelet:[
        "Strap/Chain reference: T600051840",
        "Strap length 6h (mm): 125.00",
        "Strap length 12h (mm): 80.00",
        "Strap Front: Alligator-style grained cowhide",
        "Strap back: Cow leather",
        "Strap color: Brown",
        "Buckle: Interchangeable quick release bracelet, Standard buckle",
        "Buckle options: Interchangeable quick release bracelet"
      ]
    },
  },
  {
    id:50,
    name:"Tissot Visodate 39mm",
    price:95500,
    rating:5,
    brand:"Tissot", 
    strap:"Stainless Steel",
    dial:"Blue",
    description:"The Visodate is coming back in a new 39mm version. The watch re-emerges as a graceful continuation of its legacy, an honest, reliable timepiece designed to accompany everyday moments with the same authentic character that has shaped its identify for generations. Its see-through case back reveals the refined mechanics of the Powermatic 80 movement offering up to 80 hours of autonomy. Dauphine hands coated with Super-LumiNova ensure confident readability in low light. Discover this deep blue dial version, complemented by a quick release stainless-steel grains of rice bracelet, bringing a crisp and modern feel.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwaf300b26/product-pictures/7692e9b9-f044-4de9-a27c-751ce00e9707_T157-407-11-041-00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw9234ce66/product-pictures/d365bccd-2911-4e66-bad1-797e43016c58_T157-407-11-041-00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw2ad88c0d/product-pictures/3e0037f0-90d0-4229-b2a7-25a58a852789_T157-407-11-041-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwde61fa34/product-pictures/870cd094-b170-4747-a1e2-97d11b01e3d2_T605-051-835_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw6cb597d9/product-pictures/4a351b9b-7553-4917-849f-e1985e3b80ac_T157-407-11-041-00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1574071104100",
        "Collection: Classic Traditional",
        "Weight: 120.00",
        "Warranty: 2 years",
        "Country of manufacture: Switzerland"
      ],
      case:[
        "Length: 39.00",
        "Width: 39.00",
        "Thickness: 10.45",
        "Lugs: 20.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference shape: Round",
        "Case material: 316L stainless steel case",
        "Case options: See-through caseback",
        "Crystal: Domed scratch-resistant sapphire crystal with antireflective coating"
      ],
      movement:[
        "Energy: Automatic",
        "Movement: Swiss automatic",
        "Power Reserve: Power reserve up to 80 hours",
        "Functions: Patented Nivachron balance spring",
        "Fonction: HMSD (Hour, Minute, Second, Date)",
        "Caliber: 11 1/2'''",
        "Diameter: 25,6"
      ],
      bracelet:[
        "Strap/Chain reference: T605051835",
        "Strap color: Grey",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet",
        "Bracelet Reference Link: T613051836"
      ]
    },
    gallery:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw88f091c6/product-pictures/75601a35-751a-435a-8bd5-d9d21d637ae5_T157-407-11-041-00_DETAIL-1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw1dd78f1a/product-pictures/99faf9e3-cf94-4db9-be9a-d3541fd0a65a_T157-407-11-041-00_DETAIL-2.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw6c2e9be2/product-pictures/2de1aa9d-ab16-48b3-819e-37ab7eadc777_T157-407-11-041-00_AMB.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ]
  },
  {
    id:51, 
    name:"Tissot PRC 100 Solar 39mm",
     price:60500, 
     rating:5, 
     brand:"Tissot", 
     strap:"Stainless Steel", 
     dial:"Black",
     description:"First introduced in the mid-2000s, the PRC 100 was recognised for its striking design, carving out its place in Tissot’s collection. Today, it returns with a pioneering Lightmaster Solar Quartz movement, harnessing photovoltaic energy to fuel every second. With its 39mm stainless steel case and bold dodecagonal bezel, this model exudes confidence. Beneath its sleek sapphire crystal lies a solar-powered quartz movement, designed to recharge effortlessly from both natural and artificial light. The End of Energy indicator ensures optimal performance, while the watch’s 20mm strap compatibility allows wearers to personalise their style, whether through classic leather or modern Milanese options.",
     images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw7c8b5023/product-pictures/1718b9b3-97f3-4cf0-88bf-7d3606f5edce_T151-422-33-051-00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwf5c378c3/product-pictures/268b8236-8cf8-4afa-91e9-626126e13472_T151-422-33-051-00_Profil.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwe282fa75/product-pictures/5f5f6b74-42f5-4656-95d9-6ccdafce442d_T151-422-33-051-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwe9af799e/product-pictures/2c32de30-0033-43fa-b90c-66f21d43668c_T605-050-272_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw90927a4a/product-pictures/c8ce7446-dc59-4e37-90d1-aa5c29778188_T151-422-33-051-00_Detail-1.png?sm=fit&sw=1680&sh=1680,gravity=center",
     ],
     specs:{
      global:[
        "SKU: T1514223305100",
        "Collection: Classic Contemporary",
        "Weight: 128.00",
        "Warranty: 3 years of warranty",
        "Country of manufacture: Switzerland"
      ],
      case:[
        "Length: 39.00",
        "Width: 39.00",
        "Thickness: 9.22",
        "Lugs: 20.00",
        "Water resistance: Water-resistant up to a pressure of 10 bar (100 m / 330 ft)",
        "Reference shape: Round",
        "Case material: 316L stainless steel case with black PVD coating",
        "Crystal: Scratch-resistant sapphire crystal"
      ],
      movement:[
        "Energy: Quartz",
        "Movement: Swiss quartz solar",
        "Battery: Accumulator type Panasonic CTL920F",
        "Caliber: 11 1/2'''",
        "Diameter: 25,6"
      ],
      bracelet:[
        "Strap/Chain reference: T605050272",
        "Bracelet coating: PVD",
        "Strap color: Black",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet",
        "Bracelet reference link: T613050407"
      ]
     },
     gallery:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwa89ed241/product-pictures/bfd7c430-ca38-4275-b0bc-4f8407e3f52a_T151-422-33-051-00_AMB_2.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw7b37c5ee/product-pictures/ac3dbf57-bc6b-4b85-983c-bb6cb7289e7e_T151-422-33-051-00_AMB_1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://i.pinimg.com/1200x/98/4d/c1/984dc18fbfd84cbb5653f931107b1df2.jpg"
     ]
  },
  {
    id:52,
    name:"Tissot PRC 100 Solar 39mm",
    price:55500,
    rating:5,
    brand:"Tissot",
    strap:"Stainless Steel",
    dial:"Blue",
    description:"First introduced in the mid-2000s, the PRC 100 was recognized for its striking design, carving out its place in Tissot’s collection. Today, it returns with a pioneering Lightmaster Solar Quartz movement, harnessing photovoltaic energy to fuel every second. With its 39mm stainless steel case and bold dodecagonal bezel, this model exudes confidence. Beneath its sleek sapphire crystal lies a solar-powered quartz movement, designed to recharge effortlessly from both natural and artificial light. The End of Energy indicator ensures optimal performance, while the compatibility with our 20 mm straps allows wearers to personalize their style, whether through classic leather or modern Milanese options. Discover this 39mm solar-powered watch with its stainless-steel case and matching bracelet.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwecef89d7/product-pictures/fa501af9-2eaf-4769-b2c6-7bc940a4e281_T151-422-11-351-00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw27a51c1d/product-pictures/003ee4cb-6304-47b1-b274-82a163231535_T151-422-11-351-00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw1ced649f/product-pictures/bf0e0151-5758-47b6-b26b-4a853092574d_T151-422-11-351-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw4e197bae/product-pictures/6a4adcbe-62d3-4cd5-a466-d015d551bbe5_T605-050-273_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw2d05dcf9/product-pictures/20488baa-317d-4893-ad80-f8f3d23a36b5_T151-422-11-351-00_DETAIL-1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw317c7eec/product-pictures/649039bd-7ae5-4d0b-87b2-9183cbf9fc93_T151-422-11-351-00_Detail-2.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1514221135100",
        "Collection: Classic Contemporary",
        "Weight: 128.00",
        "Warranty: 3 years of warranty",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 39.00",
        "Width: 39.00",
        "Thickness: 9.22",
        "Lugs: 20.00",
        "Water resistance: 10 bar (100 m / 330 ft)",
        "Reference shape: Round",
        "Case Material: 316L stainless steel case",
        "Crystal: Scratch-resistant sapphire crystal"
      ],
      movement:[
        "Energy: Quartz",
        "Movement: Swiss quartz solar",
        "Battery: Accumulator type Panasonic CTL920F",
        "Caliber: 11 1/2'''",
        "Diameter: 25,6"
      ],
      bracelet:[
        "Strap/Chain reference: T605050273",
        "Strap color: Grey",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet",
        "Bracelet Reference Link: T613050720"
      ]
    }
  },
  {
    id:53,
    name:"Tissot Ballade 39mm", 
    price:112500, 
    rating:5, 
    brand:"Tissot", 
    strap:"Stainless Steel", 
    dial:"Green",
    description:"The Ballade COSC is an evolution of a model with deep roots in the Tissot collection — reintroduced in 2024 and now elevated with chronometer-certified performance. At its core is the Powermatic 80 movement, officially recognized for its accuracy and reliability. Its fluted bezel defines the watch’s identity, with finely cut ridges that add depth and character to the case. The Ballade COSC combines certified performance with sharp visual detailing — a watch that carries its precision with presence.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwe78c81cf/product-pictures/fddbc77a-7076-4a8f-8f2e-e62c3c8ad2c7_T156-408-11-093-00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw9cfef280/product-pictures/c48c5b54-0df8-4cf5-b071-eb7370506e37_T156-408-11-093-00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwd6f34156/product-pictures/d4b6d330-5db1-402a-8b56-a7041aec6635_T156-408-11-093-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwd75dc83e/product-pictures/92133fa3-8026-4d85-bc1f-bd6429e7e2bd_T605-050-906_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwb6887cca/product-pictures/c665eaba-974b-486c-a2f5-ab749fd87d40_T156-408-11-093-00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1564081109300",
        "Collection: Classic Contemporary",
        "Weight: 133.00",
        "Warranty: 3 Years of Warranty",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 39.00",
        "Width: 39.00",
        "Thickness: 10.98",
        "Lugs: 20.00",
        "Water resistance: 10 bar (100 m / 330 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case",
        "Case options: See-through caseback",
        "Crystal: Scratch-resistant sapphire crystal with double-sided antireflective coating"
      ],
      movement:[
        "Energy: Automatic",
        "Movement: Swiss automatic",
        "Power Reserve: 80 hours",
        "Functions: Patented Nivachron balance spring",
        "Caliber: 11 1/2'''",
        "Diameter: 25,6",
        "COSC: Yes"
      ],
      bracelet:[
        "Strap/Chain reference: T605050906",
        "Strap color: Grey",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet",
        "Bracelet Reference Link: T613051162"
      ]
    }
  },
  {
    id:54,
    name:"Tissot Ballade Powermatic 80 Silicium",
    price:130000,
    rating:5,
    brand:"Tissot",
    strap:"Stainless Steel",
    dial:"Silver",
    description:"The Tissot Ballade Powermatic 80 Silicium is a 41mm Swiss automatic dress watch that blends classic luxury styling with modern movement technology. It features a 316L stainless-steel case, a beautifully detailed guilloché-style dial, and Tissot’s signature Clous de Paris bezel, giving it a refined fluted look inspired by much higher-end Swiss watches. The overall design feels elegant and premium, making it perfect for formal wear, office fits, and dressy evening outfits. What makes this model truly special is the Powermatic 80 automatic movement with a silicon balance spring. The movement offers an impressive 80-hour power reserve, so the watch keeps running for more than three days off the wrist. The silicon hairspring (“Silicium”) improves resistance to magnetism, temperature changes, and long-term wear, helping maintain strong accuracy over time. It also includes hacking seconds, hand-winding, a date window at 3 o’clock, and a see-through caseback so you can admire the movement",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwad280a52/product-pictures/5c09cc6b-b88f-479e-b404-9032ce0772c4_T108_408_22_278_00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw509e0a9b/product-pictures/04a5d344-e76a-4394-bddd-df010fe77856_T108_408_22_278_00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw2d0b4970/product-pictures/5a3039cf-354c-44df-ba29-a93961d70428_T108_408_22_278_00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw79f62fe8/product-pictures/c878c358-a354-462d-85c0-9c872a0ce8e9_T108_408_22_278_00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw1b0093b1/product-pictures/9eadc88b-d255-4fbf-83ea-042881188dd8_T108-408-22-278-00_DETAIL-1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw09b49755/product-pictures/d4e48e09-ada6-4cd0-b9e3-00b6a6254980_T108_408_22_278_00_DETAIL-2.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1084082227800",
        "Collection: Classic Contemporary",
        "Weight: 131.00",
        "Warranty: 3 Years of Warranty",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 39.00",
        "Width: 41.00",
        "Thickness: 9.64",
        "Lugs: 20.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case with rose gold PVD coating",
        "Case Options: See-through caseback",
        "Crystal: Scratch-resistant sapphire crystal",
      ],
      movement:[
        "Energy: Automatic",
        "Movement: Swiss Automatic",
        "Power Reserve: 80 hours",
        "Functions: Patented Silicon balance spring, Patented Regulator-assembly",
        "Fonction: HMSD (Hour, Minute, Second, Date)",
        "Caliber: 11 1/2'''",
        "Diameter: 25,6",
        "COSC: Yes"
      ],
      bracelet:[
        "Strap/Chain reference: T605041257",
        "Bracelet coating: PVD",
        "Strap color: Grey, Rose Gold 5N",
        "Buckle: Butterfly clasp with push-buttons",
        "Bracelet Reference Link: T613041269"
      ]
    }
  },
  {
    id:55,
    name:"Tissot PRX 40mm",
    price:83500,
    rating:4,
    brand:"Tissot",
    strap:"Stainless Steel",
    dial:"Blue",
    description:"If you’re looking for a slim, smooth watch with an authentic ‘70s feel, look no further than the PRX Powermatic 80. Created for those with an eye for design and packed with twenty-first century features in a Tissot case shape from 1978, the PRX is a must-have on every watch fan’s wish list. The self-winding Powermatic 80 movement delivers reliability and precision thanks to the innovative Nivachron hairspring. With 80 hours of power reserve, it’s a modern movement designed to keep pace with busy lifestyles.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc538fa47/product-pictures/59b8e7b1-d4cd-44a9-a34f-553129a984c5_T137_407_11_351_00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw16dd7389/product-pictures/420ed2bc-3fb5-4570-9734-c1f71dab41a2_T137_407_11_351_00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw68894fd3/product-pictures/a25e6739-1a25-4827-b9ff-58da52ae42a4_T137_407_11_351_00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc43fda79/product-pictures/0b15ba27-315a-43d9-ab0a-255d0ade805f_T605-046-447_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw4b19a5d6/product-pictures/df9ac882-eb16-40b9-b0f2-5fe1910e5686_T137_407_11_351_00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1374071135100",
        "Collection: Classic Contemporary",
        "Weight: 138.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 39.50",
        "Width: 40.00",
        "Thickness: 10.93",
        "Lugs: 12.00",
        "Water resistance: 10 bar (100 m / 330 ft)",
        "Reference Shape: Tonneau shape",
        "Case Material: 316L stainless steel case",
        "Case options: See-through caseback",
        "Crystal: Scratch-resistant sapphire crystal with antireflective coating"
      ],
      movement:[
        "Energy: Automatic",
        "Movement: Swiss Automatic",
        "Power Reserve: 80 hours",
        "Functions: Patented Nivachron balance spring",
        "Fonction: HMSD (Hour, Minute, Second, Date)",
        "Caliber: 11 1/2'''",
        "Diameter: 25,6"
      ],
      bracelet:[
        "Strap/Chain reference: T605046447",
        "Strap color: Grey",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet",
        "Bracelet Reference Link: T613046518"
      ]
    }
  },
  {
    id:57,
    name:"Tissot Seastar 1000 38mm",
    price:70000,
    rating:5,
    brand:"Tissot",
    strap:"Stainless Steel",
    dial:"Grey",
    description:"Born from the Seastar’s heritage, the new 38mm Quartz Chronograph introduces a new expression of the collection’s signature identity — bringing precision to motion and personality to every variation. Its 38mm stainless-steel case is water-resistant up to 30 bar (300m/ 1000ft), offering reliable performance in a format that suits a wide range of wrists. Powered by a Swiss quartz chronograph movement, it features a watersport bezel, screw-down crown and case back, and chronograph sub-dials for precise timing. Luminescent hands and markers ensure legibility in low-light conditions. Available in a range of configurations, the collection brings a wide variety of finishes and strap options to suit different moods and styles.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw953f5f9e/product-pictures/1fcf6b08-1d10-48c6-aa23-ebc1d46423f6_T120-217-22-061-00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw0b2cfe7d/product-pictures/4239e9e1-8494-4c1e-9e51-e4b5da511165_T120-217-22-061-00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwb4419c05/product-pictures/38170664-ec94-462e-8c7d-9b407f3690a5_T120-217-22-061-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwef741a57/product-pictures/b930719c-cfc2-417d-a64f-ea5598d9f4c1_T605-050-793_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw5eb70545/product-pictures/8fb11ccb-7190-4da8-8d63-73d787a6bf09_T120-217-22-061-00_DETAIL-1.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1202172206100",
        "Collection: Sport",
        "Weight: 131.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 38.00",
        "Width: 38.00",
        "Thickness: 12.95",
        "Lugs: 18.00",
        "Water resistance: 30 bar (300 m / 1000 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case with yellow gold PVD coating",
        "Case options: Mineral bezel ring, Anti-clockwise rotating bezel, Screw-down crown and caseback, Screw-down pushers",
        "Crystal: Scratch-resistant sapphire crystal with double-sided antireflective coating"
      ],
      movement:[
        "Energy: Quartz EOL",
        "Movement: Swiss Quartz",
        "Battery: battery type Renata 394",
        "Functions: EOL (battery end-of-life indicator), 30-minutes and 1/10 of a second counters, Central 60-seconds chronograph hand, ADD and SPLIT functions",
        "Caliber: 10 1/2'''",
        "Diameter: 23,3"
      ],
      bracelet:[
        "Strap/Chain reference: T605050793",
        "Bracelet coating: PVD",
        "Strap color: Grey, Yellow Gold 1N14",
        "Buckle: Folding clasp with safety and push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet",
        "Bracelet Reference Link: T613050899"
      ]
    },
    story:{
      title:"Tissot Seastar",
      image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw2eaf4fb7/product-pictures/23f40f5d-f0a2-4f1d-8830-77d588ad4b54_T120-217-22-061_AMB.png?sm=fit&sw=1680&sh=1680,gravity=center",
      text:"The Tissot Seastar 1000 merges style and performance without compromising either. The diving inspiration shapes both the appearance and the functionality of this watch. It maintains its performance to a pressure of 30 bar (300m/1'000ft), combining underwater sports and a preference for a sophisticated Swiss timepiece."
    }
  },
  {
    id:58,
    name:"Tissot Seastar 1000 Chronograph",
    price:67500,
    rating:4,
    brand:"Tissot",
    strap:"Fabric",
    dial:"Black",
    description:"The ultimate sophistication in diving equipment, both aesthetically and technically, the Tissot Seastar 1000 Chronograph embodies style and performance without compromise. Perfectly reliable up to a pressure of 30 bar (300m), it is proof that an underwater sports watch and a chronograph can be reconciled in one object. The diving theme is omnipresent with elements such as a unidirectional aluminum bezel, luminescent hands and indexes. Finally, the Tissot Seastar 1000 collection offers a multitude of choices of compatible straps.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw9c3c1b7e/product-pictures/8d598a99-895e-473a-a0c6-95adff2a5f75_T120_417_17_051_03.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw70e41dea/product-pictures/3c4de7fe-9998-4030-a57f-b8cc29130777_T120_417_17_051_03_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw0c870ff1/product-pictures/15333c8c-44c8-423f-b578-4392b1f5e9b4_T120-417-17-051-03_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc7c000b7/product-pictures/ac87473f-6e0f-410f-81b0-078a06ea6c49_T604-048-424_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwec6a65ea/product-pictures/44d49d8c-08af-4b34-b274-bb285fa4bdea_T120_417_17_051_03_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1204171705103",
        "Collection: Sport",
        "Weight: 119.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 45.50",
        "Width: 45.50",
        "Thickness: 12.82",
        "Lugs: 22.00",
        "Water resistance: 30 bar (300 m / 1000 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case with black PVD coating",
        "Case Options: Aluminium bezel ring, Anti-clockwise rotating bezel, Screw-down crown and caseback, Screw-down pushers",
        "Luminescent material on case: Super-LumiNova®",
        "Crystal: Scratch-resistant sapphire crystal with double-sided antireflective coating",
      ],
      movement:[
        "Energy: Quartz EOL",
        "Movement: Swiss quartz",
        "Battery: battery type Renata 394",
        "Functions: EOL (battery end-of-life indicator), 30-minutes and 1/10 of a second counters, Central 60-seconds chronograph hand, ADD and SPLIT functions",
        "Fonction: HMsSD (Hour, Minute, small second, central 60-Seconds hand, Date)",
        "Caliber: 13 1/4'''",
        "Diameter: 29,8"
      ],
      bracelet:[
        "Strap/Chain Reference: T604048424",
        "Strap length 6h (mm): 117.00",
        "Strap length 12h (mm): 77.00",
        "Strap Front: Fabric",
        "Strap Back: Synthetic",
        "Strap Color: Black, Blue",
        "Buckle: Standard buckle, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet"
      ]
    }
  },
  {
    id:59,
    name:"Tissot Classic Dream Swissmatic",
    price:63500,
    rating:5,
    brand:"Tissot",
    strap:"Stainless Steel",
    dial:"Silver",
    description:"These timepieces were born to become icons with their everlasting appeal and style. Every single watch of the collection will provide its wearer with sophistication, all the while providing each one of them with a hint of individuality through the many variations the line has to offer.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw1d05deba/product-pictures/bb6d493a-a8ec-49e5-b676-09e6d00008d2_T129_407_22_031_01.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw4178fd2e/product-pictures/79aad4f4-4929-4082-ae65-4bbf868f736c_T129_407_22_031_01_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw966011e8/product-pictures/22ca665e-5b5c-49dc-950b-5270b4c7cafe_T129_407_22_031_01_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwe2136079/product-pictures/45ab9f1a-f8fe-444a-b26e-ac38637a262f_T605-045-642_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwde92f8d9/product-pictures/45d70a0a-5102-4211-bd4d-535fc78fc0f8_T129_407_22_031_01_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1294072203101",
        "Collection: Classic Traditional",
        "Weight: 150.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 42.00",
        "Width: 42.00",
        "Thickness: 11.53",
        "Lugs: 22.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case with yellow gold PVD coating",
        "Case Options: See-through caseback",
        "Crystal: Scratch-resistant sapphire crystal with antireflective coating"
      ],
      movement:[
        "Energy: Automatic",
        "Movement: Swiss Tissot Automatic",
        "Power Reserve: 72 hours",
        "Functions: Patented Nivachron balance spring",
        "Fonction: HMSD (Hour, Minute, Second, Date)",
        "Caliber: 12 1/2'''",
        "Diameter: 27.4"
      ],
      bracelet:[
        "Strap/Chain reference: T605045642",
        "Bracelet coating: PVD",
        "Strap color: Grey, Yellow Gold 1N14",
        "Buckle: Butterfly clasp with push-buttons",
        "Bracelet Reference Link: T613045660"
      ]
    }
  },
  {
    id:60,
    name:"Tissot Classic Dream 42mm",
    price:30500,
    rating:5,
    brand:"Tissot",
    strap:"Stainless Steel",
    dial:"White",
    description:"These timepieces were born to become icons with their everlasting appeal and style. Every single watch of the collection will provide its wearer with sophistication, all the while providing each one of them with a hint of individuality through the many variations the line has to offer.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw73371782/product-pictures/c45a20e5-ff00-4619-853a-bd4889a89021_T129_410_16_013_00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw4bc2fb09/product-pictures/6adced8e-0cc1-4c5b-b136-be20f1773be7_T129_410_16_013_00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwfc28a4fa/product-pictures/7192b0ed-b763-4503-bcb8-9fd85c15d2ff_T129_410_16_013_00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw55e355b1/product-pictures/e12c06bf-e11e-40ab-99af-f3143148e02a_T600-045-522_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw8bb5e52d/product-pictures/bf348c07-0ffa-434f-9e98-6103fbfa33de_T129_410_16_013_00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1294101601300",
        "Collection: Classic Traditional",
        "Weight: 56.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 42.00",
        "Width: 42.00",
        "Thickness: 8.05",
        "Lugs: 22.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case",
        "Crystal: Scratch-resistant sapphire crystal"
      ],
      movement:[
        "Energy: Quartz EOL",
        "Movement: Swiss quartz",
        "Battery: battery type Renata 371",
        "Functions: EOL (battery end-of-life indicator)",
        "Fonction: HSMD (Hour, Minute, Second, Date)",
        "Caliber: 11 1/2'''",
        "Diameter (mm): 25,6"
      ],
      bracelet:[
        "Strap/Chain reference: T600045522",
        "Strap length 6h (mm): 120.00",
        "Strap length: 12h (mm): 80.00",
        "Strap Front: Alligator-style grained cowhide",
        "Strap Back: Synthetic",
        "Strap Color: Brown",
        "Buckle: Standard buckle, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet"
      ]
    }
  },
  {
    id:61,
    name:"Tissot PR 100 40mm",
    price:42500,
    rating:5,
    brand:"Tissot", 
    strap:"Stainless Steel", 
    dial:"Green",
    description:"The PR100 collection offers classic quartz chronographs in various colours. These sporty yet classy timepieces feature a polished middle row on the bracelet for a shinier look, a white disc in the date window, and a standard second hand. The G10.212 chrono quartz movement provides precision and robustness, complemented by water resistance up to 10 bar (100 meters/330 feet), and visibility in low-light conditions is guaranteed by the Super-LumiNova® coating on the needle-shaped hands.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw943b6f23/product-pictures/880428c9-ab12-40d2-9d16-a506d926024a_T150_417_11_091_00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwb38e7c2e/product-pictures/733bc82b-d358-481f-9672-d0c9f3e8d750_T150_417_11_091_00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw0ba90584/product-pictures/08c0ad15-daab-4d8a-afe0-15a750ab5609_T150-417-11-091-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw6ad77c3d/product-pictures/5117f97a-f215-42ed-8085-5817b444906f_T605-049-797_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw7aa4e599/product-pictures/f67023ec-86f8-44f4-b2a7-9278b3c599de_T150_417_11_091_00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw27713b32/product-pictures/c9e7e0bd-b263-455f-876f-e3b713eef4e8_T150-417-11-091-00_DETAIL-1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw1c8a041c/product-pictures/e8a4fe24-8533-4e3c-b0d8-254a9eae357f_T150_417_11_091_00_DETAIL-2.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1504171109100",
        "Collection: Classic Contemporary",
        "Weight: 135.0",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 40.00",
        "Width: 40.00",
        "Thickness: 11.26",
        "Lugs: 20.00",
        "Water resistance: 10 bar (100 m / 330 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case",
        "Crystal: Scratch-resistant sapphire crystal"
      ],
      movement:[
        "Energy: Quartz EOL",
        "Movement: Swiss Quartz",
        "Battery: Renata 394",
        "Functions: ADD and SPLIT functions, EOL (battery end-of-life indicator), 30-minutes and 1/10 of a second counters, Central 60-seconds chronograph hand",
        "Fonction: HMsSD (Hour, Minute, small second, central 60-Seconds hand, Date)",
        "Caliber: 13 1/4'''",
        "Diameter (mm): 29,8"
      ],
      bracelet:[
        "Strap/Chain Reference: T605049797",
        "Strap color: Grey",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet",
        "Bracelet Reference Link: T613049839"
      ]
    }
  },
  {
    id:62,
    name:"Tissot PR 100 Tour de France 40mm",
    price:51500,
    rating:5,
    brand:"Tissot",
    strap:"Stainless Steel",
    dial:"Black",
    description:"This special edition boasts a case crafted from 316L stainless steel, durable and resistant, ensuring the watch maintains its appeal even under strenuous conditions. The dial features a thematic asphalt-grained black, reflecting the road beneath the cyclists' wheels. The design incorporates a second hand in the iconic yellow of the Tour de France, cleverly shaped like a bicycle. The black disc of the date window adds a sleek touch, aligning with the watch’s overall aesthetic. The G10.212 chrono quartz movement within provides precision and robustness, complemented by water resistance up to 10 bar (100 meters/330 feet), and visibility in low-light conditions is guaranteed by the Super-LumiNova® coating on the needle-shaped hands. The caseback of this Grand Tour PR100 model is engraved with the respective logo of the Tour de France. The PR100's versatility is enhanced by a three-row metal bracelet with a butterfly buckle. A secondary bi-material black strap uses the texture of bicycle handlebar grips and features colours corresponding to the ones of the Tour de France.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw17580c54/product-pictures/180635f7-32d3-4426-bc81-9d1e999f18ec_T150_417_11_051_00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwa1497cc5/product-pictures/562cbe62-839f-4632-981d-be97cad05a63_T150_417_11_051_00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw8d66886a/product-pictures/f9425f48-0248-493d-ab97-c7452bd1d1fa_T150-417-11-051-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw9a3e3772/product-pictures/faf5f34e-24a7-4380-a619-e0b463f0234d_T605-049-796_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw78af639d/product-pictures/7b8835b2-f117-48a0-8be4-2f7f540c6276_T150_417_11_051_00_1_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwdc934d33/product-pictures/80905857-8c03-48cd-97a0-5d299cfc0a2d_T150-417-11-051-00_BOX.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1504171105100",
        "Collection: Classic Contemporary",
        "Weight: 135.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 40.00",
        "Width: 40.00",
        "Thickness: 11.26",
        "Lugs: 20.00",
        "Water resistance: 10 bar (100 m / 330 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case",
        "Case options: Engraved caseback",
        "Crystal: Scratch-resistant sapphire crystal"
      ],
      movement:[
        "Energy: Quartz EOL",
        "Movement: Swiss Quartz",
        "Battery: Renata 394",
        "Functions: ADD and SPLIT functions, EOL (battery end-of-life indicator), 30-minutes and 1/10 of a second counters, Central 60-seconds chronograph hand",
        "Fonction: HMsSD (Hour, Minute, small second, central 60-Seconds hand, Date0",
        "Caliber: 13 1/4'''",
        "Diameter (mm): 29,8"
      ],
      bracelet:[
        "Strap/Chain reference: T605049796",
        "Strap color: Grey",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet, Standard buckle",
        "Buckle options: Interchangeable quick release bracelet",
        "Bracelet Reference Link: T613049824"
      ]
    },
      gallery:[
        "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwf7257f1b/product-pictures/d288617e-c3cb-4f2f-b735-73af2c6993c9_T150_417_11_051_00_1.png?sm=fit&sw=1680&sh=1680,gravity=center",
        "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw10d7c00c/product-pictures/365995d5-8aa2-4f95-98aa-e30e8df47800_T150-417-11-051-00_DETAIL-1.png?sm=fit&sw=1680&sh=1680,gravity=center",
        "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw8b65e33f/product-pictures/05b948a4-f877-4d20-8cd7-fd716fed36b2_T150_417_11_051_00_DETAIL-2.png?sm=fit&sw=1680&sh=1680,gravity=center"
      ]
  },
  {
    id:63,
    name:"Tissot Le Locle Gold 39.3mm",
    price:227500, 
    rating:5, 
    brand:"Tissot", 
    strap:"Stainless Steel", 
    dial:"Silver",
    description:"Named after the brand's home town in the Swiss Jura mountains, the Tissot Le Locle Powermatic 80 embodies Tissot's tradition of craftsmanship. With a 39.3 millimeter 316L stainless steel & 18K rose gold, this elegant watch features a Powermatic movement and a power reserve of up to 80 hours. Its tireless work can be observed through the case's transparent caseback. This particular model is a COSC model meaning the movement has been certified for accuracy and precision by the Official Swiss Chronometer Testing Institute (COSC).",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw9af02dd4/product-pictures/89bd4aa4-3def-4fba-ae33-687d751384a8_T932-408-41-033-00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw6199b80d/product-pictures/0537ce9f-6699-4b59-b6a4-d9975ae6495c_T932-408-41-033-00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwdd2e7691/product-pictures/01acff49-12d5-4c84-99a7-5b83de2a7eca_T932-408-41-033-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwa5536c99/product-pictures/bb7b7c0f-a54d-49ce-b467-9d1a849eb728_T605-049-387_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwaf7b0f75/product-pictures/9ac26688-2c03-4b1b-9374-54791934d868_T932-408-41-033-00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwaace66d6/product-pictures/cad05dbc-81b7-4500-9fa7-2c89ffe2c8a7_T932-408-41-033-00_DETAIL-1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw953eb394/product-pictures/b177d3c3-e14f-4859-ab7a-e3afb7bd2a1d_T932-408-41-033-00_DETAIL-2.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T9324084103300",
        "Collection: Classic Traditional",
        "Weight: 126.70",
        "Warranty: 3 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 39.30",
        "Width: 39.30",
        "Thickness: 10.45",
        "Lugs: 19.00",
        "Water resistance: 3 bar (30 m / 100 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case with 18K rose gold bezel",
        "Case options: See-through caseback",
        "Crystal: Scratch-resistant sapphire crystal with antireflective coating"
      ],
      movement:[
        "Energy: Automatic",
        "Movement: Swiss Automatic",
        "Power Reserve: 80 hours",
        "Fonction: HMSD (Hour, Minute, Second, Date)",
        "Caliber: 11 1/2'''",
        "Diameter (mm): 25,6",
        "COSC: Yes"
      ],
      bracelet:[
        "Strap/Chain reference: T605049387",
        "Strap color: Grey",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet",
        "Bracelet Reference Link: T613051201"
      ]
    }
  },
  {
    id:64,
    name:"Tissot Le Locle Open Heart",
    price:93500,
    rating:5,
    brand:"Tissot",
    strap:"Leather",
    dial:"Silver",
    description:"Named after Tissot's hometown and created to celebrate its 150th anniversary, the Le Locle line perfectly embodies the DNA and craftsmanship values of the brand. Powered by our Powermatic 80 movement with an 80-hour power reserve, the Le Locle Powermatic 80 features beautiful Roman numerals and the traditional Le Locle signature. Take a glance at the mechanical heart of this model with its brown leather strap for a chic and elegant look.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwa0a6920c/product-pictures/51faed92-5795-4292-a338-165b2de1aff4_T006_407_16_033_01.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw0ee8d187/product-pictures/8138b8ec-700b-4b3e-a3a5-f58fbfb2bfc4_T006_407_16_033_01_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw45b1598a/product-pictures/dab8df45-fc0c-4810-bc6c-3e40853fa141_T006_407_16_033_01_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw03cadccc/product-pictures/27b8651f-abee-41c3-adc0-8c7fb8360c90_T604-047-475_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwa2b73c63/product-pictures/770943f8-5109-4b89-8c65-73657eb0f2c6_T006_407_16_033_01_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T0064071603301",
        "Collection: Classic Traditional",
        "Weight: 70.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 39.30",
        "Width: 39.30",
        "Thickness: 9.75",
        "Lugs: 19.00",
        "Water resistance: 3 bar (30 m / 100 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case",
        "Case options: See-through caseback",
        "Crystal: Scratch-resistant sapphire crystal"
      ],
      movement:[
        "Energy: Automatic",
        "Movement: SWiss Automatic",
        "Power Reserve: 80 hours",
        "Functions: Patented Nivachron balance spring",
        "Caliber: 11 1/2'''",
        "Diameter (mm): 25,6"
      ],
      bracelet:[
        "Strap/Chain reference: T604047475",
        "Strap length 6h (mm): 115.00",
        "Strap length 12h (mm): 75.00",
        "Strap Front: Alligator-style synthetic grained leather",
        "Strap Back: Synthetic",
        "Strap Color: Brown",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet"
      ]
    }
  },
  {
    id:65,
    name:"Tissot Carson Premium Powermatic 80",
    price:84500,
    rating:5,
    brand:"Tissot",
    strap:"Stainless Steel",
    dial:"Silver",
    description:"The Tissot Carson, an all-timer which will suit any time or place, will be the perfect partner to accompany you to every great occasion in your life so that every moment you live is right on time. Its classic style allows it to never go out of date, while giving it its sumptuous look, highlighted by a graceful dial design and elongated fine hands that move around the dial in time.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc35e7365/product-pictures/2b21d370-0c20-4cce-aae7-2f34d67e63bb_T122_407_11_033_00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwebf15ac2/product-pictures/055546d8-88cc-4aec-b8a0-c8c86d53d40b_T122_407_11_033_00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw52cb7982/product-pictures/49d14cb8-145d-4502-9cb9-488c2cea29fb_T122_407_11_033_00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw116c413b/product-pictures/4810c6ca-a621-4324-94de-50d1b73bb196_T605-043-015_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw18e03c21/product-pictures/992e8580-9dc6-4d98-bf7b-80b493a7235d_T122_407_11_033_00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1224071103300",
        "Collection: Classic Traditional",
        "Weight: 108.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 40.00",
        "Width: 40.00",
        "Thickness: 10.25",
        "Lugs: 20.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case",
        "Case options: See-through caseback",
        "Crystal: Domed scratch-resistant sapphire crystal with antireflective coating"
      ],
      movement:[
        "Energy: Automatic",
        "Movement: Swiss Automatic",
        "Power Reserve: 80 hours",
        "Fonction: HMSD (Hour, Minute, Second, Date)",
        "Caliber: 11 1/2'''",
        "Diameter (mm): 25,6"
      ],
      bracelet:[
        "Strap/Chain reference: T605043015",
        "Strap color: Grey",
        "Buckle: Butterfly clasp with push-buttons",
        "Bracelet Reference Link: T613043058"
      ]
    },
    story:{
      title:"Tissot Carson",
      image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw1908edf4/product-pictures/762ff60d-a437-41d4-877d-71027c340db2_T122-407-11-033-00_AMB_1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      text:"The Tissot Carson will be the perfect accessory to wear on any occasion. Its classic style never goes out of style: with its graceful dial design and elongated fine hands, you will love wearing this timepiece on a daily basis."
    }
  },
  {
    id:66,
    name:"Tissot Carson Premium 40mm",
    price:41000,
    rating:4,
    brand:"Tissot",
    strap:"Leather",
    dial:"Blue",
    description:"The Tissot Carson will be the perfect accessory to wear on any occasion. Its classic style never goes out of date: with its graceful dial design and elongated fine hands, you will love wearing this timepiece on a daily basis. Discover this 40mm quartz watch with its dark blue dial with a moonphase window and matching leather strap, for a chic and elegant look.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw3bcc3d39/product-pictures/692df74f-76c4-459b-a9ea-c457fceeecbb_T122_423_16_043_00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw74a96e65/product-pictures/4da438aa-d567-4381-9919-c2885ffc3845_T122_423_16_043_00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw65bdd510/product-pictures/6feb9291-602a-4fcf-8f00-393ef1479109_T122_423_16_043_00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw57afd073/product-pictures/94577181-c154-4582-9784-f97fbd9db95d_T600-041-534_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw8b3a10a6/product-pictures/ad6cc704-8ec7-406f-bf29-d0504426c230_T122_423_16_043_00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwa27f509c/product-pictures/50b8b645-2196-4192-976d-6d6d4d9fab57_T122-423-16-043-00_DETAIL-1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwe99f7408/product-pictures/2b9184da-01e6-4989-9ddb-7de796c49f96_T122_423_16_043_00_DETAIL-2.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1224231604300",
        "Collection: Classic Traditional",
        "Weight: 57.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 40.00",
        "Width: 40.00",
        "Thickness: 7.62",
        "Lugs: 20.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case",
        "Crystal: Scratch-resistant sapphire crystal"
      ],
      movement:[
        "Energy: Quartz EOL",
        "Movement: Swiss quartz",
        "Battery: Renata 371",
        "Functions: EOL (battery end-of-life indicator), Moonphase indicator",
        "Caliber: 10 1/2'''",
        "Diameter (mm): 23.30"
      ],
      bracelet:[
        "Strap/Chain reference: T600041534",
        "Strap length 6h (mm): 125.00",
        "Strap length 12h (mm): 80.00",
        "Strap Front: Alligator-style grained cowhide",
        "Strap color: Blue",
        "Buckle: Standard buckle, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet"
      ]
    }
  },
  {
    id:67,
    name:"Tissot Chemin des Tourelles Skeleton 39mm",
    price:111500,
    rating:5,
    brand:"Tissot",
    strap:"Stainless Steel",
    dial:"Blue",
    description:"The Tissot Chemin des Tourelles is a very special piece that encapsulates an important part of Tissot's history. It bears the name of the street in Le Locle, Switzerland, where the Tissot factory was established in 1907, and where the company can still be found today. Its contemporary design is perfectly paired with the high quality of our Powermatic 80 movement, for a classic and elegant style. Discover this 39mm automatic model with its stainless steel bracelet, its blue accents and its skeleton dial, revealing the mechanisms of this luxurious timepiece.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc76eec95/product-pictures/65bc8b58-6b52-4991-ac41-2f0f8af25c2f_T139_836_11_048_00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw4fbe5d7e/product-pictures/68636a7b-1619-4ebd-ad7d-68498890a660_T139_836_11_048_00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc4e264bf/product-pictures/ab5d1873-9051-49b7-93ad-f3c2ce007178_T139-836-11-048-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw1307425f/product-pictures/88cd9ad1-691a-406a-b4c3-ecd658b7f195_T605-048-460_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw9e1a5ca4/product-pictures/94ea19b6-dd28-426e-b29a-9aebe53b32c1_T139_836_11_048_00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1398361104800",
        "Collection: Classic Traditional",
        "Weight: 122.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 39.00",
        "Width: 39.00",
        "Thickness: 11.22",
        "Lugs: 20.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case",
        "Case options: See-through caseback",
        "Crystal: Domed scratch-resistant sapphire crystal with antireflective coating"
      ],
      movement:[
        "Energy: Automatic",
        "Movement: Swiss Automatic",
        "Power Reserve: 80 hours",
        "Functions: Patented Nivachron balance spring",
        "Caliber: 11 1/2'''",
        "Diameter (mm): 25,6"
      ],
      bracelet:[
        "Strap/Chain reference: T605048460",
        "Strap color: Grey",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet",
        "Bracelet Reference Link: T613048474"
      ]
    },
    story:{
      title:"Tissot Chemin des Tourelles",
      image:"https://www.tissotwatches.com/on/demandware.static/-/Library-Sites-Tissot-SharedLibrary/default/dw29d44212/2-PLP/1-PLP-BANNER/DESKTOP-VISUALS/Tis-Digital-Chemindestourelles-Skeleton-Category-Banner-Desktop.png",
      text:"Named after the street in Le Locle, Switzerland, where the Tissot factory was established back in 1907 and can still be found today, these iconic pieces of craftsmanship embody luxury and timeless elegance."
    }
  },
  {
    id:68,
    name:"Tissot Chemin Des Tourelles Skeleton 39mm",
    price:103500,
    rating:5,
    brand:"Tissot",
    strap:"Leather",
    dial:"Ivory",
    description:"The Tissot Chemin des Tourelles is a very special piece that encapsulates an important part of Tissot's history. It bears the name of the street in Le Locle, Switzerland, where the Tissot factory was established in 1907, and where the company can still be found today. Its contemporary design is perfectly paired with the high quality of our Powermatic 80 movement, for a classic and elegant style. Discover this 39mm automatic model with its stainless steel bracelet, its blue accents and its skeleton dial, revealing the mechanisms of this luxurious timepiece.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw761beebe/product-pictures/c01327b0-a38e-4eed-85e5-3d6dc9602126_T139_836_16_261_00.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwf166c327/product-pictures/fc220bb7-5f59-4d9a-bea4-06c1fb562bf8_T139_836_16_261_00_PROFIL.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw8d8a55e8/product-pictures/e92e123a-e417-40b8-9478-03c6da8ad968_T139-836-16-261-00_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc88e4a85/product-pictures/c93c594f-6b95-4d49-930c-f6263a7f4756_T600-049-592_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw0f56890a/product-pictures/9cf74619-ec8e-4629-98ee-ee7b4fa69622_T139_836_16_261_00_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1398361626100",
        "Collection: Classic Traditional",
        "Weight: 63.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 39.00",
        "Width: 39.00",
        "Thickness: 11.22",
        "Lugs: 20.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference Shape: Round",
        "Case Material: 316L stainless steel case",
        "Case options: See-through caseback",
        "Crystal: Domed scratch-resistant sapphire crystal with antireflective coating"
      ],
      movement:[
        "Energy: Automatic",
        "Movement: Swiss automatic",
        "Power Reserve: 80 hours",
        "Functions: Patented Nivachron balance spring",
        "Caliber: 11 1/2'''",
        "Diameter (mm): 25,6"
      ],
      bracelet:[
        "Strap/Chain reference: T600049592",
        "Strap length 6h (mm): 120.00",
        "Strap length 12h (mm): 75.00",
        "Strap Front: Embossed cow leather",
        "Strap back: Synthetic",
        "Strap color: Green",
        "Buckle: Butterfly clasp with push-buttons, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet"
      ]
    }
  },
  {
    id:69,
    name:"Tissot T-Touch Connect Sport 43.75mm",
    price:124500,
    rating:5,
    brand:"Tissot",
    strap:"Rubber",
    dial:"Black",
    description:"Connect your watch to the Tissot T-Connect app to explore detailed activity insights and performance metrics. Stay up to date with the latest features and improvements thanks to regular software updates. Stay connected throughout the day. Your Tissot connected watch alerts you of incoming calls, messages, calendar events, timers and more. Right on your wrist, when paired with your smartphone.Thanks to solar charging, your Tissot connected watch can run for months without needing to be plugged in. Integrated solar cells beneath the dial capture light to extend battery life for unmatched endurance in a sleek design. Monitor how solar charging and feature usage affect your battery life. The Tissot T-Connect app gives you a clear view of your watch’s energy consumption, helping you get the most out of every charge. Track your steps, calories burned, distance, and active minutes throughout the day. Set personal goals and stay motivated to move more, every day, directly from your wrist. Track your heart rate in real time during sports activities or check it anytime on demand. The sensor on the back of your watch supports your performance, whenever you need it. Whether you're running, cycling or training, your watch captures key performance metrics like speed, distance, heart rate, laps and more. In the Tissot T-Connect app, you can access detailed stats including training zones and VO2 max, available for running activities.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw965480cd/product-pictures/0f856281-a55d-45d1-94c2-f50122ae3e3e_T153_420_47_051_04.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw7256b0e4/product-pictures/f6a626d9-7b6c-4273-8f03-21dbf4791049_T153_420_47_051_04_PROFIl.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc64c5c87/product-pictures/28f06ce2-d159-4dc3-b644-62296f04e8b4_T153_420_47_051_04_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc6513397/product-pictures/a7b4eecf-4072-4256-9ddb-abdc747da9e9_T603-048-907_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw8c7e949a/product-pictures/35e37f9b-e5bd-4a57-83f7-4db71d29363a_T153_420_47_051_04_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1534204705104",
        "Collection: Sport Connect",
        "Weight: 63.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 43.00",
        "Width: 43.75",
        "Thickness: 13.47",
        "Lugs: 21.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference Shape: Round",
        "Case Material: Antimagnetic titanium case with black PVD coating",
        "Case options: Ceramic bezel",
        "Crystal: Tactile scratch-resistant sapphire crystal"
      ],
      movement:[
        "Energy: Quartz",
        "Movement: Swiss connected quartz solar tactile",
        "Battery: Accumulator type Renata ICP371427SPC",
        "Functions: Time, Time zones, Automatic daylight saving time, Perpetual calendar, Alarm, Timer, Chrono split, Chrono lap, Chrono log book, Step counter, Calories burned, Distance travelled, speed, pace, heart rate, Notifications, incoming calls, Connection alerts, move alerts, Eco mode, Automatic standby mode",
        "Caliber: 16,5'''",
        "Diameter (mm): 37,5"
      ],
      bracelet:[
        "Strap/Chain reference: T603048907",
        "Strap length 6h (mm): 118.80",
        "Strap length 12h (mm): 80.55",
        "Strap Front: Synthetic",
        "Strap back: Synthetic",
        "Strap color: Black",
        "Buckle: Standard buckle, Interchangeable quick release bracelet",
        "Buckle options: Interchangeable quick release bracelet"
      ]
    },
    story:{
      title:"Tissot T-Touch Connect Sport",
      image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwc7b06d0f/product-pictures/a331dc17-769c-4d4f-929f-f9e4f8bdc85f_T153-420-47-051-04_AMB1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      text:"Tissot T-Touch Connect Sport collection blends style and functionality. These fine watches are Swiss Made sports watches and designed for active individuals who value their well-being and appreciate a genuine timepiece on their wrist."
    },
    gallery:[
      "https://i.pinimg.com/1200x/d6/25/53/d62553e2c61a1e1e9e8df8b69b7beb50.jpg",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwe63a4ee0/product-pictures/8f33abcb-4a1e-4b91-819b-df21420a3907_T153-420-47-051-04_AMB3.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw1f8a052a/product-pictures/09ce7717-c750-4147-9026-77b6f60fe132_T153-420-47-051-04_AMB2.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ]
  },
  {
    id:70,
    name:"Tissot T-Touch Connect Jungfraubahn 43.75mm",
    price:129000,
    rating:5,
    brand:"Tissot",
    strap:"Fabric",
    dial:"Black",
    description:"Connect your watch to the Tissot T-Connect app to explore detailed activity insights and performance metrics. Stay up to date with the latest features and improvements thanks to regular software updates. Stay connected throughout the day. Your Tissot connected watch alerts you of incoming calls, messages, calendar events, timers and more. Right on your wrist, when paired with your smartphone. Thanks to solar charging, your Tissot connected watch can run for months without needing to be plugged in. Integrated solar cells beneath the dial capture light to extend battery life for unmatched endurance in a sleek design. Monitor how solar charging and feature usage affect your battery life. The Tissot T-Connect app gives you a clear view of your watch’s energy consumption, helping you get the most out of every charge. Track your steps, calories burned, distance, and active minutes throughout the day. Set personal goals and stay motivated to move more, every day, directly from your wrist. Track your heart rate in real time during sports activities or check it anytime on demand. The sensor on the back of your watch supports your performance, whenever you need it. Whether you're running, cycling or training, your watch captures key performance metrics like speed, distance, heart rate, laps and more. In the Tissot T-Connect app, you can access detailed stats including training zones and VO2 max, available for running activities.",
    images:[
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw2776c492/product-pictures/319bf1cf-23f3-4361-abe9-b905e9e64139_T153-420-47-051-06_Shadow.png",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwf9bfcdb4/product-pictures/0c774acd-f5e8-4b12-bc9c-4bcbf535135c_T153-420-47-051-06_PROFIl.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw525fa415/product-pictures/4b71d8ff-73db-4adf-a0c6-89945de62c51_T153-420-47-051-06_B1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwabe6c217/product-pictures/83fd6af8-b4f0-4bbf-af43-cf0ce65caccc_T604-050-431_ZOOM.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dwe628d2ea/product-pictures/e5810c37-ccea-4d66-ba4a-975464b3529b_T153-420-47-051-06_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw0fc81413/product-pictures/45c648b5-e8cf-4a70-9d5f-050cff706fe2_T153-420-47-051-06_DETAIL-1.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw0239c233/product-pictures/fc518e98-8e46-4f73-a85c-e8d294baec46_T153-420-47-051-06_DETAIL-2.png?sm=fit&sw=1680&sh=1680,gravity=center",
      "https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw9e6bb860/product-pictures/18b094b3-68f4-40ab-b100-4225280db685_T153-420-47-051-06_OPENED_BOX.png?sm=fit&sw=1680&sh=1680,gravity=center"
    ],
    specs:{
      global:[
        "SKU: T1534204705106",
        "Collection: Sport Connect",
        "Weight: 69.00",
        "Warranty: 2 Years",
        "Country of Manufacture: Switzerland"
      ],
      case:[
        "Length: 43.00",
        "Width: 43.75",
        "Thickness: 13.47",
        "Lugs: 21.00",
        "Water resistance: 5 bar (50 m / 165 ft)",
        "Reference Shape: Round",
        "Case Material: Antimagnetic titanium case with black PVD coating",
        "Case options: Ceramic bezel",
        "Crystal: Tactile scratch-resistant sapphire crystal"
      ],
      movement:[
        "Energy: Quartz",
        "Movement: Swiss connected quartz solar tactile",
        "Battery: Accumulator type Renata ICP371427SPC",
        "Functions: speed, pace, heart rate, Alarm, move alerts, incoming calls, Automatic standby mode, Eco mode, Time, Connection alerts, Notifications, Distance travelled, Step counter, Chrono log book, Chrono lap, Chrono split, Timer, Automatic daylight saving time, Time zones, Calories burned, Perpetual calendar",
        "Caliber: 16,5'''",
        "Diameter (mm): 37,5"
      ],
      bracelet:[
        "Strap/Chain reference: T604050431",
        "Strap length 6h (mm): 118.80",
        "Strap length 12h (mm): 80.55",
        "Strap Front: Fabric",
        "Strap back: Synthetic",
        "Strap color: Black",
        "Buckle: Interchangeable quick release bracelet, Standard buckle",
        "Buckle options: Interchangeable quick release bracelet"
      ]
    },
    story:{
      title:"Tissot T-Touch Connect Sport",
      image:"https://www.tissotwatches.com/dw/image/v2/BKKD_PRD/on/demandware.static/-/Sites-Tissot-Catalogue/default/dw72598e4c/product-pictures/5f092959-5013-4492-ae2d-2d1149fda0c1_T153-420-47-051-06-1_WRIST.png?sm=fit&sw=1680&sh=1680,gravity=center",
      text:"Tissot T-Touch Connect Sport collection blends style and functionality. These fine watches are Swiss Made sports watches and designed for active individuals who value their well-being and appreciate a genuine timepiece on their wrist."
    }
  }
  ];

  export default products;