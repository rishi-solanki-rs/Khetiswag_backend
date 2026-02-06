const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const Product = require('../models/productModel');
const Order = require('../models/orderModel');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../config/config.env') });

// Sample Users
const users = [
    {
        name: "Admin User",
        email: "admin@khetiswag.com",
        gender: "Male",
        password: "admin12345",
        role: "admin",
        avatar: {
            public_id: "avatars/admin",
            url: "https://res.cloudinary.com/dd0mdsb3h/image/upload/v1644511488/avatars/admin_avatar.jpg"
        }
    },
    {
        name: "Rajesh Kumar",
        email: "rajesh.kumar@example.com",
        gender: "Male",
        password: "password123",
        role: "user",
        avatar: {
            public_id: "avatars/user1",
            url: "https://res.cloudinary.com/dd0mdsb3h/image/upload/v1644511488/avatars/user1.jpg"
        }
    },
    {
        name: "Priya Sharma",
        email: "priya.sharma@example.com",
        gender: "Female",
        password: "password123",
        role: "user",
        avatar: {
            public_id: "avatars/user2",
            url: "https://res.cloudinary.com/dd0mdsb3h/image/upload/v1644511488/avatars/user2.jpg"
        }
    },
    {
        name: "Amit Patel",
        email: "amit.patel@example.com",
        gender: "Male",
        password: "password123",
        role: "user",
        avatar: {
            public_id: "avatars/user3",
            url: "https://res.cloudinary.com/dd0mdsb3h/image/upload/v1644511488/avatars/user3.jpg"
        }
    },
    {
        name: "Sneha Singh",
        email: "sneha.singh@example.com",
        gender: "Female",
        password: "password123",
        role: "user",
        avatar: {
            public_id: "avatars/user4",
            url: "https://res.cloudinary.com/dd0mdsb3h/image/upload/v1644511488/avatars/user4.jpg"
        }
    }
];

// Sample Products with Reviews
const products = [
    // Electronics - Laptops
    {
        name: "Dell Inspiron 15 3000 Intel Core i3 11th Gen",
        description: "Dell Inspiron 15 3000 Intel Core i3 11th Gen 15.6 inch FHD Laptop with Alexa Built-in (8GB/256GB SSD/Windows 11/MS Office/Black/1.85kg)",
        highlights: [
            "11th Generation Intel Core i3-1115G4 Processor",
            "8GB DDR4 RAM, 256GB SSD",
            "15.6 inch Full HD Anti-glare LED Backlit Display",
            "Windows 11 Home + MS Office Home and Student 2021",
            "Intel UHD Graphics",
            "1 Year Onsite Hardware Service"
        ],
        specifications: [
            { title: "Processor", description: "Intel Core i3-1115G4 (11th Gen)" },
            { title: "RAM", description: "8GB DDR4" },
            { title: "Storage", description: "256GB SSD" },
            { title: "Display", description: "15.6 inch FHD (1920x1080)" },
            { title: "Graphics", description: "Intel UHD Graphics" },
            { title: "Operating System", description: "Windows 11 Home" }
        ],
        price: 32990,
        cuttedPrice: 42990,
        images: [
            {
                public_id: "products/laptop1",
                url: "https://rukminim1.flixcart.com/image/416/416/ktketu80/computer/s/3/4/inspiron-3511-laptop-dell-original-imag6ytggzhskyhf.jpeg"
            }
        ],
        brand: {
            name: "Dell",
            logo: {
                public_id: "brands/dell",
                url: "https://rukminim1.flixcart.com/image/128/128/kpr8k280/computer/v/h/d/na-laptop-dell-original-imag3y78f8nxzpkh.jpeg"
            }
        },
        category: "Laptops",
        stock: 25,
        warranty: 12,
        ratings: 4.3,
        numOfReviews: 0,
        reviews: []
    },
    {
        name: "HP 15s Ryzen 5 Quad Core AMD Laptop",
        description: "HP 15s Ryzen 5 Quad Core AMD Laptop with 15.6 inch FHD Display, 8GB RAM, 512GB SSD, Windows 11 Home, MS Office",
        highlights: [
            "AMD Ryzen 5 5500U Processor",
            "8GB DDR4 RAM, 512GB SSD",
            "15.6 inch Full HD Display",
            "Windows 11 Home + MS Office 2021",
            "AMD Radeon Graphics",
            "1 Year Onsite Warranty"
        ],
        specifications: [
            { title: "Processor", description: "AMD Ryzen 5 5500U" },
            { title: "RAM", description: "8GB DDR4" },
            { title: "Storage", description: "512GB SSD" },
            { title: "Display", description: "15.6 inch FHD" },
            { title: "Graphics", description: "AMD Radeon Graphics" },
            { title: "Operating System", description: "Windows 11 Home" }
        ],
        price: 44990,
        cuttedPrice: 59990,
        images: [
            {
                public_id: "products/laptop2",
                url: "https://rukminim1.flixcart.com/image/416/416/l2hwwi80/computer/g/e/j/15s-eq2144au-laptop-hp-original-imagdtnzhqjzrh2h.jpeg"
            }
        ],
        brand: {
            name: "HP",
            logo: {
                public_id: "brands/hp",
                url: "https://rukminim1.flixcart.com/image/128/128/l2hwwi80/computer/g/e/j/15s-eq2144au-laptop-hp-original-imagdtnzhqjzrh2h.jpeg"
            }
        },
        category: "Laptops",
        stock: 18,
        warranty: 12,
        ratings: 4.5,
        numOfReviews: 0,
        reviews: []
    },
    
    // Electronics - Mobiles
    {
        name: "Samsung Galaxy M32 5G (Sky Blue, 128 GB)",
        description: "Samsung Galaxy M32 5G with 6GB RAM and 128GB Storage, Dimensity 720 Processor, 48MP Quad Camera",
        highlights: [
            "6GB RAM | 128GB ROM",
            "16.76 cm (6.6 inch) HD+ Display",
            "48MP + 8MP + 2MP + 2MP | 13MP Front Camera",
            "5000 mAh Lithium Ion Battery",
            "MediaTek Dimensity 720 Processor"
        ],
        specifications: [
            { title: "RAM", description: "6GB" },
            { title: "Storage", description: "128GB" },
            { title: "Display", description: "6.6 inch HD+" },
            { title: "Rear Camera", description: "48MP + 8MP + 2MP + 2MP" },
            { title: "Front Camera", description: "13MP" },
            { title: "Battery", description: "5000 mAh" }
        ],
        price: 14999,
        cuttedPrice: 24999,
        images: [
            {
                public_id: "products/mobile1",
                url: "https://rukminim1.flixcart.com/image/416/416/ksdjma80/mobile/s/z/a/galaxy-m32-5g-sm-m326bzbhins-samsung-original-imag65y8yys4fj7j.jpeg"
            }
        ],
        brand: {
            name: "Samsung",
            logo: {
                public_id: "brands/samsung",
                url: "https://rukminim1.flixcart.com/image/128/128/ksdjma80/mobile/s/z/a/galaxy-m32-5g-sm-m326bzbhins-samsung-original-imag65y8yys4fj7j.jpeg"
            }
        },
        category: "Mobiles",
        stock: 45,
        warranty: 12,
        ratings: 4.2,
        numOfReviews: 0,
        reviews: []
    },
    {
        name: "Redmi Note 11 (Horizon Blue, 128 GB)",
        description: "Redmi Note 11 with 6GB RAM, 128GB Storage, Qualcomm Snapdragon 680 Processor, 50MP Quad Camera",
        highlights: [
            "6GB RAM | 128GB ROM",
            "16.33 cm (6.43 inch) Full HD+ AMOLED Display",
            "50MP + 8MP + 2MP + 2MP | 13MP Front Camera",
            "5000 mAh Battery with 33W Fast Charging",
            "Qualcomm Snapdragon 680 Processor"
        ],
        specifications: [
            { title: "RAM", description: "6GB" },
            { title: "Storage", description: "128GB" },
            { title: "Display", description: "6.43 inch Full HD+ AMOLED" },
            { title: "Rear Camera", description: "50MP Quad Camera" },
            { title: "Front Camera", description: "13MP" },
            { title: "Battery", description: "5000 mAh" }
        ],
        price: 13999,
        cuttedPrice: 18999,
        images: [
            {
                public_id: "products/mobile2",
                url: "https://rukminim1.flixcart.com/image/416/416/l0igvww0/mobile/r/q/m/-original-imagca5aPhGjkfhs.jpeg"
            }
        ],
        brand: {
            name: "Redmi",
            logo: {
                public_id: "brands/redmi",
                url: "https://rukminim1.flixcart.com/image/128/128/l0igvww0/mobile/r/q/m/-original-imagca5aPhGjkfhs.jpeg"
            }
        },
        category: "Mobiles",
        stock: 60,
        warranty: 12,
        ratings: 4.4,
        numOfReviews: 0,
        reviews: []
    },
    {
        name: "Apple iPhone 13 (Starlight, 128 GB)",
        description: "Apple iPhone 13 with A15 Bionic chip, 12MP Dual Camera System, and Super Retina XDR Display",
        highlights: [
            "128 GB ROM",
            "15.49 cm (6.1 inch) Super Retina XDR Display",
            "12MP + 12MP | 12MP Front Camera",
            "A15 Bionic Chip with 5-core GPU",
            "All Day Battery Life",
            "Face ID Authentication"
        ],
        specifications: [
            { title: "Storage", description: "128GB" },
            { title: "Display", description: "6.1 inch Super Retina XDR" },
            { title: "Rear Camera", description: "12MP Dual Camera" },
            { title: "Front Camera", description: "12MP TrueDepth" },
            { title: "Processor", description: "A15 Bionic Chip" },
            { title: "Operating System", description: "iOS 15" }
        ],
        price: 69900,
        cuttedPrice: 79900,
        images: [
            {
                public_id: "products/iphone13",
                url: "https://rukminim1.flixcart.com/image/416/416/ktketu80/mobile/6/n/d/iphone-13-mlpg3hn-a-apple-original-imag6vpyghayhhrh.jpeg"
            }
        ],
        brand: {
            name: "Apple",
            logo: {
                public_id: "brands/apple",
                url: "https://rukminim1.flixcart.com/image/128/128/ktketu80/mobile/6/n/d/iphone-13-mlpg3hn-a-apple-original-imag6vpyghayhhrh.jpeg"
            }
        },
        category: "Mobiles",
        stock: 30,
        warranty: 12,
        ratings: 4.7,
        numOfReviews: 0,
        reviews: []
    },

    // Electronics - Smart Watches
    {
        name: "Noise ColorFit Pro 3 Smart Watch",
        description: "Noise ColorFit Pro 3 with 1.55 inch Display, 60 Sports Modes, Heart Rate Monitor",
        highlights: [
            "1.55 inch HD Display",
            "60+ Sports Modes",
            "24x7 Heart Rate Monitoring",
            "10 Days Battery Life",
            "IP68 Water Resistant",
            "Smart Notifications"
        ],
        specifications: [
            { title: "Display", description: "1.55 inch HD Touch Screen" },
            { title: "Battery", description: "10 Days" },
            { title: "Water Resistance", description: "IP68" },
            { title: "Sports Modes", description: "60+" },
            { title: "Connectivity", description: "Bluetooth 5.0" }
        ],
        price: 2499,
        cuttedPrice: 4999,
        images: [
            {
                public_id: "products/smartwatch1",
                url: "https://rukminim1.flixcart.com/image/416/416/kwxv98w0/smartwatch/4/h/u/android-ios-colorfit-pro-3-noise-original-imag9hsyhbzzj5zh.jpeg"
            }
        ],
        brand: {
            name: "Noise",
            logo: {
                public_id: "brands/noise",
                url: "https://rukminim1.flixcart.com/image/128/128/kwxv98w0/smartwatch/4/h/u/android-ios-colorfit-pro-3-noise-original-imag9hsyhbzzj5zh.jpeg"
            }
        },
        category: "Electronics",
        stock: 100,
        warranty: 12,
        ratings: 4.1,
        numOfReviews: 0,
        reviews: []
    },

    // Fashion - Men's Clothing
    {
        name: "Men Regular Fit Solid Casual Shirt",
        description: "Stylish and comfortable regular fit casual shirt perfect for everyday wear",
        highlights: [
            "Regular Fit",
            "100% Cotton",
            "Machine Washable",
            "Casual Wear",
            "Full Sleeve"
        ],
        specifications: [
            { title: "Material", description: "100% Cotton" },
            { title: "Fit", description: "Regular Fit" },
            { title: "Pattern", description: "Solid" },
            { title: "Sleeve", description: "Full Sleeve" },
            { title: "Occasion", description: "Casual" }
        ],
        price: 499,
        cuttedPrice: 1499,
        images: [
            {
                public_id: "products/shirt1",
                url: "https://rukminim1.flixcart.com/image/416/416/kx25ksw0/shirt/p/i/h/l-st10-vebnor-original-imag9mzwyhfgu5yh.jpeg"
            }
        ],
        brand: {
            name: "VEBNOR",
            logo: {
                public_id: "brands/vebnor",
                url: "https://rukminim1.flixcart.com/image/128/128/kx25ksw0/shirt/p/i/h/l-st10-vebnor-original-imag9mzwyhfgu5yh.jpeg"
            }
        },
        category: "Fashion",
        stock: 150,
        warranty: 0,
        ratings: 4.0,
        numOfReviews: 0,
        reviews: []
    },
    {
        name: "Men Slim Fit Jeans",
        description: "Premium quality slim fit jeans with stretchable fabric for maximum comfort",
        highlights: [
            "Slim Fit",
            "Stretchable Denim",
            "5 Pocket Design",
            "Machine Washable",
            "Mid Rise"
        ],
        specifications: [
            { title: "Material", description: "Denim with Stretch" },
            { title: "Fit", description: "Slim Fit" },
            { title: "Rise", description: "Mid Rise" },
            { title: "Pattern", description: "Solid" },
            { title: "Pockets", description: "5 Pockets" }
        ],
        price: 799,
        cuttedPrice: 2499,
        images: [
            {
                public_id: "products/jeans1",
                url: "https://rukminim1.flixcart.com/image/416/416/xif0q/jean/z/x/s/30-jeans-kneecut-blue-3-black-27-coper-buck-original-imagkhnufuhsdhfz.jpeg"
            }
        ],
        brand: {
            name: "Coper Buck",
            logo: {
                public_id: "brands/coperbuck",
                url: "https://rukminim1.flixcart.com/image/128/128/xif0q/jean/z/x/s/30-jeans-kneecut-blue-3-black-27-coper-buck-original-imagkhnufuhsdhfz.jpeg"
            }
        },
        category: "Fashion",
        stock: 80,
        warranty: 0,
        ratings: 4.2,
        numOfReviews: 0,
        reviews: []
    },

    // Fashion - Women's Clothing
    {
        name: "Women Printed Anarkali Kurta",
        description: "Beautiful printed anarkali kurta perfect for ethnic occasions",
        highlights: [
            "Anarkali Style",
            "Printed Design",
            "Rayon Fabric",
            "3/4 Sleeve",
            "Calf Length"
        ],
        specifications: [
            { title: "Material", description: "Rayon" },
            { title: "Pattern", description: "Printed" },
            { title: "Style", description: "Anarkali" },
            { title: "Length", description: "Calf Length" },
            { title: "Sleeve", description: "3/4 Sleeve" }
        ],
        price: 599,
        cuttedPrice: 1999,
        images: [
            {
                public_id: "products/kurta1",
                url: "https://rukminim1.flixcart.com/image/416/416/xif0q/kurta/h/h/x/xxl-soch-1001-soch-original-imaggmj4vhzfmhhj.jpeg"
            }
        ],
        brand: {
            name: "Soch",
            logo: {
                public_id: "brands/soch",
                url: "https://rukminim1.flixcart.com/image/128/128/xif0q/kurta/h/h/x/xxl-soch-1001-soch-original-imaggmj4vhzfmhhj.jpeg"
            }
        },
        category: "Fashion",
        stock: 65,
        warranty: 0,
        ratings: 4.3,
        numOfReviews: 0,
        reviews: []
    },

    // Appliances
    {
        name: "LG 1.5 Ton 3 Star Split Inverter AC",
        description: "LG 1.5 Ton 3 Star AI Convertible 6-in-1 Cooling Split Inverter AC with HD Filter",
        highlights: [
            "1.5 Ton Capacity",
            "3 Star Energy Rating",
            "Inverter Compressor",
            "AI Convertible 6-in-1 Cooling",
            "HD Filter with Anti-Virus Protection",
            "10 Year Compressor Warranty"
        ],
        specifications: [
            { title: "Capacity", description: "1.5 Ton" },
            { title: "Energy Rating", description: "3 Star" },
            { title: "Compressor", description: "Inverter" },
            { title: "Cooling Technology", description: "AI Convertible 6-in-1" },
            { title: "Filter", description: "HD Filter" },
            { title: "Warranty", description: "10 Years on Compressor" }
        ],
        price: 34990,
        cuttedPrice: 52990,
        images: [
            {
                public_id: "products/ac1",
                url: "https://rukminim1.flixcart.com/image/416/416/xif0q/air-conditioner-new/c/h/w/-original-imagmgvzhqfqrkfn.jpeg"
            }
        ],
        brand: {
            name: "LG",
            logo: {
                public_id: "brands/lg",
                url: "https://rukminim1.flixcart.com/image/128/128/xif0q/air-conditioner-new/c/h/w/-original-imagmgvzhqfqrkfn.jpeg"
            }
        },
        category: "Appliances",
        stock: 15,
        warranty: 12,
        ratings: 4.4,
        numOfReviews: 0,
        reviews: []
    },
    {
        name: "Samsung 653L Frost Free Side by Side Refrigerator",
        description: "Samsung 653L Side by Side Refrigerator with Digital Inverter Technology and Twin Cooling Plus",
        highlights: [
            "653L Capacity",
            "Frost Free",
            "Side by Side Design",
            "Digital Inverter Compressor",
            "Twin Cooling Plus Technology",
            "10 Year Compressor Warranty"
        ],
        specifications: [
            { title: "Capacity", description: "653 Litres" },
            { title: "Type", description: "Frost Free" },
            { title: "Design", description: "Side by Side" },
            { title: "Compressor", description: "Digital Inverter" },
            { title: "Technology", description: "Twin Cooling Plus" },
            { title: "Warranty", description: "10 Years on Compressor" }
        ],
        price: 62990,
        cuttedPrice: 89990,
        images: [
            {
                public_id: "products/fridge1",
                url: "https://rukminim1.flixcart.com/image/416/416/kg8avm80/refrigerator-new/y/v/z/rs72r5001sl-tl-samsung-original-imafwg8txdbehhvy.jpeg"
            }
        ],
        brand: {
            name: "Samsung",
            logo: {
                public_id: "brands/samsung",
                url: "https://rukminim1.flixcart.com/image/128/128/kg8avm80/refrigerator-new/y/v/z/rs72r5001sl-tl-samsung-original-imafwg8txdbehhvy.jpeg"
            }
        },
        category: "Appliances",
        stock: 10,
        warranty: 12,
        ratings: 4.5,
        numOfReviews: 0,
        reviews: []
    },
    {
        name: "IFB 6.5 kg Fully Automatic Front Load Washing Machine",
        description: "IFB 6.5kg Fully Automatic Front Load with Aqua Energie Water Softener and In-built Heater",
        highlights: [
            "6.5 kg Capacity",
            "Fully Automatic Front Load",
            "Aqua Energie Water Softener",
            "In-built Heater",
            "1000 RPM",
            "4 Year Comprehensive Warranty"
        ],
        specifications: [
            { title: "Capacity", description: "6.5 kg" },
            { title: "Type", description: "Fully Automatic Front Load" },
            { title: "Technology", description: "Aqua Energie" },
            { title: "Heater", description: "In-built" },
            { title: "Max Spin Speed", description: "1000 RPM" },
            { title: "Warranty", description: "4 Years" }
        ],
        price: 24990,
        cuttedPrice: 35990,
        images: [
            {
                public_id: "products/washing-machine1",
                url: "https://rukminim1.flixcart.com/image/416/416/xif0q/washing-machine-new/u/g/c/-original-imagpg8yfqczhfqj.jpeg"
            }
        ],
        brand: {
            name: "IFB",
            logo: {
                public_id: "brands/ifb",
                url: "https://rukminim1.flixcart.com/image/128/128/xif0q/washing-machine-new/u/g/c/-original-imagpg8yfqczhfqj.jpeg"
            }
        },
        category: "Appliances",
        stock: 20,
        warranty: 48,
        ratings: 4.3,
        numOfReviews: 0,
        reviews: []
    },

    // Home - Furniture
    {
        name: "Perfect Homes Studio Fabric 3 + 1 + 1 Grey Sofa Set",
        description: "Modern grey sofa set with premium fabric upholstery, perfect for your living room",
        highlights: [
            "3 + 1 + 1 Configuration",
            "Premium Fabric Upholstery",
            "Wooden Frame",
            "High Density Foam",
            "Modern Design",
            "1 Year Warranty"
        ],
        specifications: [
            { title: "Configuration", description: "3 + 1 + 1 Seater" },
            { title: "Material", description: "Fabric" },
            { title: "Frame Material", description: "Wood" },
            { title: "Cushion Type", description: "High Density Foam" },
            { title: "Color", description: "Grey" },
            { title: "Assembly", description: "Carpenter Assembly" }
        ],
        price: 28999,
        cuttedPrice: 59999,
        images: [
            {
                public_id: "products/sofa1",
                url: "https://rukminim1.flixcart.com/image/416/416/xif0q/sofa-set/g/p/m/grey-82-fabric-3-3-1-1-56-5-ssstdsf3115-flipkart-perfect-homes-original-imagsm5yhvhfggue.jpeg"
            }
        ],
        brand: {
            name: "Perfect Homes",
            logo: {
                public_id: "brands/perfect-homes",
                url: "https://rukminim1.flixcart.com/image/128/128/xif0q/sofa-set/g/p/m/grey-82-fabric-3-3-1-1-56-5-ssstdsf3115-flipkart-perfect-homes-original-imagsm5yhvhfggue.jpeg"
            }
        },
        category: "Home",
        stock: 12,
        warranty: 12,
        ratings: 4.2,
        numOfReviews: 0,
        reviews: []
    },
    {
        name: "WOODNESS Engineered Wood King Box Bed",
        description: "Spacious king size box bed with hydraulic storage, perfect for modern bedrooms",
        highlights: [
            "King Size",
            "Hydraulic Storage",
            "Engineered Wood",
            "Wenge Finish",
            "Box Design",
            "2 Year Warranty"
        ],
        specifications: [
            { title: "Size", description: "King (78x72 inches)" },
            { title: "Material", description: "Engineered Wood" },
            { title: "Storage", description: "Hydraulic Lift-on" },
            { title: "Finish", description: "Wenge" },
            { title: "Assembly", description: "Carpenter Assembly" },
            { title: "Warranty", description: "2 Years" }
        ],
        price: 18999,
        cuttedPrice: 45999,
        images: [
            {
                public_id: "products/bed1",
                url: "https://rukminim1.flixcart.com/image/416/416/xif0q/bed/h/d/z/king-no-78-engineered-wood-yes-yes-72-sdbn1102-storage-box-bed-original-imaggskhsyagsyzu.jpeg"
            }
        ],
        brand: {
            name: "WOODNESS",
            logo: {
                public_id: "brands/woodness",
                url: "https://rukminim1.flixcart.com/image/128/128/xif0q/bed/h/d/z/king-no-78-engineered-wood-yes-yes-72-sdbn1102-storage-box-bed-original-imaggskhsyagsyzu.jpeg"
            }
        },
        category: "Home",
        stock: 8,
        warranty: 24,
        ratings: 4.4,
        numOfReviews: 0,
        reviews: []
    },

    // Electronics - TVs
    {
        name: "Mi 138 cm (55 inch) Ultra HD (4K) LED Smart Android TV",
        description: "Mi 4A 138 cm (55 inch) Ultra HD (4K) LED Smart Android TV with Dolby Audio and Built-in Chromecast",
        highlights: [
            "55 inch Ultra HD (4K) Display",
            "Android TV with Google Assistant",
            "Dolby Audio + DTS-HD",
            "Built-in Chromecast",
            "20W Speakers",
            "1 Year Warranty"
        ],
        specifications: [
            { title: "Screen Size", description: "55 inch (138 cm)" },
            { title: "Resolution", description: "Ultra HD (3840x2160)" },
            { title: "Operating System", description: "Android TV" },
            { title: "Audio", description: "20W Dolby Audio + DTS-HD" },
            { title: "Connectivity", description: "WiFi, Bluetooth, HDMI, USB" },
            { title: "Smart Features", description: "Google Assistant, Chromecast" }
        ],
        price: 34999,
        cuttedPrice: 54999,
        images: [
            {
                public_id: "products/tv1",
                url: "https://rukminim1.flixcart.com/image/416/416/kh9gbrk0/television/w/r/p/mi-l55m5-5ain-original-imafx32fzphuqcyb.jpeg"
            }
        ],
        brand: {
            name: "Mi",
            logo: {
                public_id: "brands/mi",
                url: "https://rukminim1.flixcart.com/image/128/128/kh9gbrk0/television/w/r/p/mi-l55m5-5ain-original-imafx32fzphuqcyb.jpeg"
            }
        },
        category: "Electronics",
        stock: 22,
        warranty: 12,
        ratings: 4.4,
        numOfReviews: 0,
        reviews: []
    },

    // Electronics - Headphones
    {
        name: "boAt Rockerz 450 Bluetooth Headset",
        description: "boAt Rockerz 450 Bluetooth On-Ear Headphones with 40mm Drivers and 15 Hours Playback",
        highlights: [
            "Bluetooth 4.2",
            "40mm Dynamic Drivers",
            "15 Hours Playback",
            "Ergonomic Design",
            "Physical Noise Isolation",
            "1 Year Warranty"
        ],
        specifications: [
            { title: "Connectivity", description: "Bluetooth 4.2" },
            { title: "Driver Size", description: "40mm" },
            { title: "Battery Life", description: "15 Hours" },
            { title: "Type", description: "On-Ear" },
            { title: "Microphone", description: "Yes" },
            { title: "Warranty", description: "1 Year" }
        ],
        price: 1299,
        cuttedPrice: 3990,
        images: [
            {
                public_id: "products/headphones1",
                url: "https://rukminim1.flixcart.com/image/416/416/k6mibgw0/headphone/w/g/z/boat-rockerz-450-original-imafpg9yy8hbmfvy.jpeg"
            }
        ],
        brand: {
            name: "boAt",
            logo: {
                public_id: "brands/boat",
                url: "https://rukminim1.flixcart.com/image/128/128/k6mibgw0/headphone/w/g/z/boat-rockerz-450-original-imafpg9yy8hbmfvy.jpeg"
            }
        },
        category: "Electronics",
        stock: 120,
        warranty: 12,
        ratings: 4.3,
        numOfReviews: 0,
        reviews: []
    },

    // Electronics - Cameras
    {
        name: "Canon EOS 1500D DSLR Camera Body+ 18-55 mm Lens",
        description: "Canon EOS 1500D DSLR Camera with 24.1MP CMOS Sensor, Full HD Video Recording and Built-in WiFi",
        highlights: [
            "24.1 MP CMOS Sensor",
            "Full HD 1080p Video Recording",
            "DIGIC 4+ Image Processor",
            "9-Point Auto Focus",
            "Built-in WiFi with NFC",
            "1 Year Warranty"
        ],
        specifications: [
            { title: "Sensor", description: "24.1MP CMOS" },
            { title: "ISO Range", description: "100-6400 (expandable to 12800)" },
            { title: "Video", description: "Full HD 1080p" },
            { title: "Processor", description: "DIGIC 4+" },
            { title: "Connectivity", description: "WiFi, NFC" },
            { title: "Lens", description: "18-55mm Kit Lens" }
        ],
        price: 29999,
        cuttedPrice: 44995,
        images: [
            {
                public_id: "products/camera1",
                url: "https://rukminim1.flixcart.com/image/416/416/jt4olu80/dslr-camera/r/z/x/1500d-eos-canon-original-imafejjghjqhk4vp.jpeg"
            }
        ],
        brand: {
            name: "Canon",
            logo: {
                public_id: "brands/canon",
                url: "https://rukminim1.flixcart.com/image/128/128/jt4olu80/dslr-camera/r/z/x/1500d-eos-canon-original-imafejjghjqhk4vp.jpeg"
            }
        },
        category: "Electronics",
        stock: 15,
        warranty: 12,
        ratings: 4.5,
        numOfReviews: 0,
        reviews: []
    },

    // Home - Kitchen Appliances
    {
        name: "Philips HL7756/00 Mixer Grinder",
        description: "Philips 750 Watt Mixer Grinder with 3 Jars and Advanced Air Ventilation System",
        highlights: [
            "750 Watt Motor",
            "3 Stainless Steel Jars",
            "Air Ventilation System",
            "Turbo Anti Clock wise Rotation",
            "Motor Overload Protector",
            "2 Year Warranty"
        ],
        specifications: [
            { title: "Power", description: "750 Watts" },
            { title: "Jars", description: "3 Jars (1.5L, 1L, 0.3L)" },
            { title: "Material", description: "Stainless Steel" },
            { title: "Speed", description: "3 Speed + Pulse" },
            { title: "Safety", description: "Overload Protector" },
            { title: "Warranty", description: "2 Years" }
        ],
        price: 4299,
        cuttedPrice: 8995,
        images: [
            {
                public_id: "products/mixer1",
                url: "https://rukminim1.flixcart.com/image/416/416/xif0q/mixer-grinder-juicer/f/p/r/hl7756-00-philips-original-imaggng7hkyrgqyg.jpeg"
            }
        ],
        brand: {
            name: "Philips",
            logo: {
                public_id: "brands/philips",
                url: "https://rukminim1.flixcart.com/image/128/128/xif0q/mixer-grinder-juicer/f/p/r/hl7756-00-philips-original-imaggng7hkyrgqyg.jpeg"
            }
        },
        category: "Home",
        stock: 35,
        warranty: 24,
        ratings: 4.4,
        numOfReviews: 0,
        reviews: []
    },

    // Fashion - Footwear
    {
        name: "Nike Revolution 5 Running Shoes",
        description: "Nike Revolution 5 Men's Running Shoes with Lightweight Cushioning and Breathable Upper",
        highlights: [
            "Lightweight Cushioned Midsole",
            "Breathable Mesh Upper",
            "Durable Rubber Outsole",
            "Minimalist Design",
            "Lace Closure",
            "Ideal for Running"
        ],
        specifications: [
            { title: "Type", description: "Running Shoes" },
            { title: "Upper Material", description: "Mesh" },
            { title: "Sole Material", description: "Rubber" },
            { title: "Closure", description: "Lace-up" },
            { title: "Cushioning", description: "Soft Foam" },
            { title: "Occasion", description: "Sports & Casual" }
        ],
        price: 3495,
        cuttedPrice: 4495,
        images: [
            {
                public_id: "products/shoes1",
                url: "https://rukminim1.flixcart.com/image/416/416/xif0q/shoe/z/w/c/6-bq3204-005-nike-black-white-anthracite-original-imagg7zzkktgzpc4.jpeg"
            }
        ],
        brand: {
            name: "Nike",
            logo: {
                public_id: "brands/nike",
                url: "https://rukminim1.flixcart.com/image/128/128/xif0q/shoe/z/w/c/6-bq3204-005-nike-black-white-anthracite-original-imagg7zzkktgzpc4.jpeg"
            }
        },
        category: "Fashion",
        stock: 75,
        warranty: 3,
        ratings: 4.3,
        numOfReviews: 0,
        reviews: []
    }
];

// Function to seed database
const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        mongoose.set('strictQuery', false);
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log('MongoDB Connected for Seeding...');

        // Clear existing data
        console.log('Clearing existing data...');
        await User.deleteMany();
        await Product.deleteMany();
        await Order.deleteMany();
        console.log('Existing data cleared!');

        // Insert Users
        console.log('Inserting users...');
        const usersWithHashedPasswords = await Promise.all(
            users.map(async (user) => ({
                ...user,
                password: await bcrypt.hash(user.password, 10),
            }))
        );
        const createdUsers = await User.insertMany(usersWithHashedPasswords);
        console.log(`${createdUsers.length} users inserted!`);

        // Assign user to products
        const adminUser = createdUsers[0];
        const regularUsers = createdUsers.slice(1);

        // Add reviews to some products
        const productsWithReviews = products.map((product, index) => {
            if (index % 3 === 0 && regularUsers.length > 0) {
                // Add 1-3 reviews to every third product
                const numReviews = Math.floor(Math.random() * 3) + 1;
                const reviews = [];
                let totalRating = 0;

                for (let i = 0; i < numReviews && i < regularUsers.length; i++) {
                    const rating = Math.floor(Math.random() * 2) + 4; // 4 or 5 stars
                    totalRating += rating;
                    reviews.push({
                        user: regularUsers[i]._id,
                        name: regularUsers[i].name,
                        rating: rating,
                        comment: [
                            "Great product! Highly recommended.",
                            "Excellent quality and fast delivery.",
                            "Good value for money.",
                            "Works perfectly as described.",
                            "Very satisfied with the purchase."
                        ][Math.floor(Math.random() * 5)]
                    });
                }

                return {
                    ...product,
                    user: adminUser._id,
                    reviews: reviews,
                    numOfReviews: reviews.length,
                    ratings: totalRating / reviews.length
                };
            }
            return {
                ...product,
                user: adminUser._id
            };
        });

        // Insert Products
        console.log('Inserting products...');
        const createdProducts = await Product.insertMany(productsWithReviews);
        console.log(`${createdProducts.length} products inserted!`);

        // Create sample orders
        console.log('Creating sample orders...');
        const orders = [];
        
        // Create 3 orders for different users
        for (let i = 0; i < 3 && i < regularUsers.length && i < createdProducts.length; i++) {
            const orderProducts = createdProducts.slice(i * 2, (i * 2) + 2); // 2 products per order
            
            orders.push({
                shippingInfo: {
                    address: ["123 Main Street", "456 Park Avenue", "789 Garden Road"][i],
                    city: ["Mumbai", "Delhi", "Bangalore"][i],
                    state: ["Maharashtra", "Delhi", "Karnataka"][i],
                    country: "India",
                    pincode: [400001, 110001, 560001][i],
                    phoneNo: [9876543210, 9876543211, 9876543212][i]
                },
                orderItems: orderProducts.map(product => ({
                    name: product.name,
                    price: product.price,
                    quantity: Math.floor(Math.random() * 2) + 1,
                    image: product.images[0].url,
                    product: product._id
                })),
                user: regularUsers[i]._id,
                paymentInfo: {
                    id: `pay_${Date.now()}${i}`,
                    status: "succeeded"
                },
                paidAt: new Date(),
                totalPrice: orderProducts.reduce((sum, product) => sum + product.price, 0),
                orderStatus: ["Processing", "Shipped", "Delivered"][i],
                createdAt: new Date(Date.now() - (i * 24 * 60 * 60 * 1000)) // Staggered dates
            });
        }

        const createdOrders = await Order.insertMany(orders);
        console.log(`${createdOrders.length} orders inserted!`);

        console.log('\n✅ Database seeded successfully!');
        console.log('\n📊 Summary:');
        console.log(`   - Users: ${createdUsers.length}`);
        console.log(`   - Products: ${createdProducts.length}`);
        console.log(`   - Orders: ${createdOrders.length}`);
        console.log('\n🔐 Admin Credentials:');
        console.log('   Email: admin@khetiswag.com');
        console.log('   Password: admin12345');
        console.log('\n👤 User Credentials:');
        console.log('   Email: rajesh.kumar@example.com');
        console.log('   Password: password123');
        
        mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

// Run seeder
seedDatabase();
