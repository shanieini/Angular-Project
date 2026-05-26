import { Component } from '@angular/core';
import { TableColumn } from '../table/table';
import { PageComponent } from '../page/page'

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [PageComponent],
  templateUrl: './products-page.html',
})

export class ProductsPageComponent {
  productColumns: TableColumn[] = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Product Name' },
    { key: 'price', label: 'Price', type: 'currency' },
    { key: 'releaseDate', label: 'Release Date', type: 'date' },
    { key: 'inStock', label: 'In Stock', type: 'boolean' },
    { key: 'description', label: 'Description' }
  ];

  products = [
    {
      id: 1,
      name: 'Dell Laptop',
      price: 4500,
      releaseDate: new Date('2026-01-15'),
      inStock: true,
      description: 'Powerful laptop for developers, featuring a high-end processor and fast SSD.'
    },
    {
      id: 2,
      name: '27" Gaming Monitor',
      price: 1200,
      releaseDate: new Date('2025-11-01'),
      inStock: true,
      description: 'Curved monitor with ultra-fast refresh rate and rich color accuracy.'
    },
    {
      id: 3,
      name: 'Ergonomic Wireless Mouse',
      price: 250,
      releaseDate: new Date('2026-03-10'),
      inStock: false,
      description: 'Designed for long working hours to prevent wrist strain.'
    },
    {
      id: 4,
      name: 'RGB Mechanical Keyboard',
      price: 400,
      releaseDate: new Date('2025-12-20'),
      inStock: true,
      description: 'Mechanical keyboard with customizable RGB backlighting, ideal for gamers and typists.'
    },
    {
      id: 5,
      name: 'ANC Wireless Headphones',
      price: 800,
      releaseDate: new Date('2026-02-05'),
      inStock: false,
      description: 'Active noise-canceling headphones, perfect for focused work in noisy environments.'
    },
    {
      id: 6,
      name: '24" LED Monitor',
      price: 600,
      releaseDate: new Date('2025-10-15'),
      inStock: true,
      description: 'High-quality LED monitor, suitable for everyday office tasks and light gaming.'
    },
    {
      id: 7,
      name: '4K Web Camera',
      price: 350,
      releaseDate: new Date('2026-01-22'),
      inStock: true,
      description: 'Ultra HD webcam with autofocus and dual microphones for clear streaming.'
    },
    {
      id: 8,
      name: '1TB Portable SSD',
      price: 450,
      releaseDate: new Date('2025-09-18'),
      inStock: true,
      description: 'High-speed external solid-state drive with rugged shock resistance.'
    },
    {
      id: 9,
      name: 'USB-C Docking Station',
      price: 550,
      releaseDate: new Date('2025-11-12'),
      inStock: true,
      description: '11-in-1 hub supporting triple displays, ethernet, and power delivery.'
    },
    {
      id: 10,
      name: 'Bluetooth Soundbar',
      price: 300,
      releaseDate: new Date('2026-04-02'),
      inStock: true,
      description: 'Compact desktop soundbar with deep bass and crystal clear audio.'
    },
    {
      id: 11,
      name: 'Vertical Wireless Mouse',
      price: 280,
      releaseDate: new Date('2026-02-14'),
      inStock: true,
      description: 'Ergonomic vertical design that promotes a neutral handshake wrist position.'
    },
    {
      id: 12,
      name: 'Dual Monitor Stand',
      price: 220,
      releaseDate: new Date('2025-08-30'),
      inStock: true,
      description: 'Heavy-duty desk mount desk arm, fully adjustable for two screens up to 32 inches.'
    },
    {
      id: 13,
      name: 'Microphone Boom Arm',
      price: 150,
      releaseDate: new Date('2025-12-05'),
      inStock: false,
      description: 'Adjustable suspension scissor arm for studio microphones and streaming.'
    },
    {
      id: 14,
      name: 'Condenser USB Microphone',
      price: 480,
      releaseDate: new Date('2026-01-08'),
      inStock: true,
      description: 'Professional plug-and-play microphone for podcasting, gaming, and recording.'
    },
    {
      id: 15,
      name: 'Gaming Desk Mat (XL)',
      price: 90,
      releaseDate: new Date('2025-07-20'),
      inStock: true,
      description: 'Extended large mouse pad with stitched edges and water-resistant coating.'
    },
    {
      id: 16,
      name: 'Wi-Fi 6E Router',
      price: 750,
      releaseDate: new Date('2026-03-25'),
      inStock: true,
      description: 'Tri-band gigabit wireless router for high-speed internet and minimal latency.'
    },
    {
      id: 17,
      name: 'Ring Light with Stand',
      price: 180,
      releaseDate: new Date('2025-10-10'),
      inStock: true,
      description: 'Dimmable LED ring light with multiple color modes for content creation.'
    },
    {
      id: 18,
      name: 'Graphics Drawing Tablet',
      price: 950,
      releaseDate: new Date('2026-02-28'),
      inStock: true,
      description: 'Digital art tablet featuring a battery-free stylus with 8192 pressure levels.'
    },
    {
      id: 19,
      name: 'Smart LED Desk Lamp',
      price: 190,
      releaseDate: new Date('2025-11-25'),
      inStock: true,
      description: 'Eye-caring desk lamp compatible with voice assistants and auto-brightness.'
    },
    {
      id: 20,
      name: 'Laptop Cooling Pad',
      price: 130,
      releaseDate: new Date('2025-06-14'),
      inStock: true,
      description: 'Slim cooling stand equipped with five quiet fans and adjustable height.'
    },
    {
      id: 21,
      name: 'MacBook Pro 14"',
      price: 9000,
      releaseDate: new Date('2025-11-10'),
      inStock: true,
      description: 'Premium laptop featuring advanced silicon, stunning Liquid Retina XDR display.'
    },
    {
      id: 22,
      name: 'iPad Air',
      price: 2800,
      releaseDate: new Date('2026-03-01'),
      inStock: true,
      description: 'Versatile lightweight tablet powered by an M-series chip, ideal for creators.'
    },
    {
      id: 23,
      name: 'Wireless Charger Trio',
      price: 290,
      releaseDate: new Date('2025-12-15'),
      inStock: true,
      description: '3-in-1 fast charging station for your phone, smartwatch, and earbuds.'
    },
    {
      id: 24,
      name: 'Mechanical Numpad',
      price: 120,
      releaseDate: new Date('2026-01-20'),
      inStock: false,
      description: 'Standalone 21-key mechanical numeric keypad with hot-swappable switches.'
    },
    {
      id: 25,
      name: 'HD Laser Projector',
      price: 3200,
      releaseDate: new Date('2026-04-18'),
      inStock: true,
      description: 'Home theater projector delivering crisp visuals and smart TV capabilities.'
    },
    {
      id: 26,
      name: 'External Blu-ray Drive',
      price: 380,
      releaseDate: new Date('2025-05-12'),
      inStock: true,
      description: 'Slim external disc drive for reading and writing Blu-ray, DVD, and CD data.'
    },
    {
      id: 27,
      name: 'Smart Fitness Watch',
      price: 1100,
      releaseDate: new Date('2026-02-10'),
      inStock: true,
      description: 'Advanced health tracking smartwatch with built-in GPS and heart rate monitor.'
    },
    {
      id: 28,
      name: 'VR Gaming Headset',
      price: 2400,
      releaseDate: new Date('2025-10-30'),
      inStock: false,
      description: 'All-in-one standalone virtual reality headset with high-res displays.'
    },
    {
      id: 29,
      name: 'Ergonomic Office Chair',
      price: 1600,
      releaseDate: new Date('2025-07-15'),
      inStock: true,
      description: 'High-back mesh chair with adjustable lumbar support and 3D armrests.'
    },
    {
      id: 30,
      name: 'Electric Standing Desk',
      price: 2100,
      releaseDate: new Date('2025-09-05'),
      inStock: true,
      description: 'Motorized height-adjustable desk with memory presets and a spacious surface.'
    },
    {
      id: 31,
      name: 'Trackball Mouse',
      price: 320,
      releaseDate: new Date('2026-03-14'),
      inStock: true,
      description: 'Wireless trackball mouse offering precise thumb control and ergonomic shape.'
    },
    {
      id: 32,
      name: 'Bluetooth Label Printer',
      price: 240,
      releaseDate: new Date('2025-11-18'),
      inStock: true,
      description: 'Inkless thermal label maker controlled directly via smartphone app.'
    },
    {
      id: 33,
      name: 'Privacy Screen Filter',
      price: 110,
      releaseDate: new Date('2025-06-22'),
      inStock: true,
      description: 'Anti-glare blackout privacy filter for 15.6" laptops to block side views.'
    },
    {
      id: 34,
      name: 'Cable Management Box',
      price: 70,
      releaseDate: new Date('2025-05-01'),
      inStock: true,
      description: 'Sleek storage solution to hide power strips, cords, and messy cables.'
    },
    {
      id: 35,
      name: 'Under-Desk Footrest',
      price: 140,
      releaseDate: new Date('2025-08-11'),
      inStock: true,
      description: 'Ergonomic memory foam cushion designed to improve posture and circulation.'
    },
    {
      id: 36,
      name: 'Smart Plug Power Strip',
      price: 160,
      releaseDate: new Date('2026-01-05'),
      inStock: true,
      description: 'Wi-Fi enabled surge protector with individual outlet control and USB ports.'
    },
    {
      id: 37,
      name: '1080p Budget Webcam',
      price: 120,
      releaseDate: new Date('2025-04-17'),
      inStock: true,
      description: 'Simple plug-and-play Full HD camera for Zoom and Teams meetings.'
    },
    {
      id: 38,
      name: 'USB-C Cable 10ft',
      price: 45,
      releaseDate: new Date('2025-03-10'),
      inStock: true,
      description: 'Nylon braided fast-charging cable with high-speed data transfer capability.'
    },
    {
      id: 39,
      name: 'Monitor Light Bar',
      price: 260,
      releaseDate: new Date('2026-02-20'),
      inStock: true,
      description: 'Screenbar e-reading lamp that saves space and prevents eye fatigue.'
    },
    {
      id: 40,
      name: 'Green Screen Panel',
      price: 390,
      releaseDate: new Date('2025-10-05'),
      inStock: false,
      description: 'Collapsible chroma key panel for seamless background removal during streams.'
    },
    {
      id: 41,
      name: 'Asus ROG Gaming Laptop',
      price: 7800,
      releaseDate: new Date('2026-02-12'),
      inStock: true,
      description: 'High-performance gaming machine with a dedicated state-of-the-art GPU.'
    },
    {
      id: 42,
      name: 'Lenovo ThinkPad',
      price: 5200,
      releaseDate: new Date('2025-12-01'),
      inStock: true,
      description: 'Legendary business laptop with durable chassis and an industry-leading keyboard.'
    },
    {
      id: 43,
      name: 'HP Pavilion Desktop',
      price: 3400,
      releaseDate: new Date('2025-08-22'),
      inStock: true,
      description: 'Reliable tower PC perfect for family use, study, and daily workloads.'
    },
    {
      id: 44,
      name: 'Mini PC Ryzen 7',
      price: 2200,
      releaseDate: new Date('2026-04-10'),
      inStock: true,
      description: 'Ultra-compact desktop computer packing powerful processing and multiple IO ports.'
    },
    {
      id: 45,
      name: '32" 4K Monitor',
      price: 1800,
      releaseDate: new Date('2026-01-30'),
      inStock: true,
      description: 'Immersive large screen monitor featuring breathtaking 4K crisp clarity.'
    },
    {
      id: 46,
      name: 'UltraWide 34" Monitor',
      price: 2300,
      releaseDate: new Date('2025-11-15'),
      inStock: true,
      description: '21:9 aspect ratio monitor providing extra screen real estate for multitasking.'
    },
    {
      id: 47,
      name: 'Portable 15.6" Monitor',
      price: 650,
      releaseDate: new Date('2025-09-24'),
      inStock: true,
      description: 'Slim lightweight external screen that connects via a single USB-C cable.'
    },
    {
      id: 48,
      name: 'Gaming Mouse Wireless',
      price: 450,
      releaseDate: new Date('2026-03-03'),
      inStock: true,
      description: 'Ultra-lightweight gaming mouse with a flawless optical sensor and long battery.'
    },
    {
      id: 49,
      name: 'Silent Wireless Mouse',
      price: 110,
      releaseDate: new Date('2025-05-20'),
      inStock: true,
      description: 'Compact mouse with click sound reduced by over 90% for quiet workspaces.'
    },
    {
      id: 50,
      name: 'Mechanical TKL Keyboard',
      price: 350,
      releaseDate: new Date('2025-10-18'),
      inStock: true,
      description: 'Tenkeyless layout mechanical keyboard maximizing desk space for mouse movement.'
    },
    {
      id: 51,
      name: 'Bluetooth Travel Keyboard',
      price: 180,
      releaseDate: new Date('2025-07-04'),
      inStock: true,
      description: 'Ultra-slim foldable keyboard designed for easy packing with smartphones and tablets.'
    },
    {
      id: 52,
      name: 'Studio Monitor Speakers',
      price: 990,
      releaseDate: new Date('2025-12-10'),
      inStock: false,
      description: 'Active desktop reference speakers providing flat, accurate sound reproduction.'
    },
    {
      id: 53,
      name: 'USB-C Earbuds',
      price: 90,
      releaseDate: new Date('2025-04-02'),
      inStock: true,
      description: 'Simple wired digital earphones with inline microphone and volume controls.'
    },
    {
      id: 54,
      name: 'Wireless Gaming Headset',
      price: 650,
      releaseDate: new Date('2026-01-11'),
      inStock: true,
      description: 'Immersive 7.1 surround sound gaming headset with low-latency wireless connection.'
    },
    {
      id: 55,
      name: 'Streaming Capture Card',
      price: 590,
      releaseDate: new Date('2025-08-14'),
      inStock: true,
      description: 'Record and stream console gameplay in flawless 4K at 60 frames per second.'
    },
    {
      id: 56,
      name: '2TB Internal NVMe SSD',
      price: 720,
      releaseDate: new Date('2025-11-20'),
      inStock: true,
      description: 'Blazing fast Gen4 PCIe M.2 SSD for extreme loading speeds in PCs and consoles.'
    },
    {
      id: 57,
      name: '32GB DDR5 RAM Kit',
      price: 600,
      releaseDate: new Date('2025-10-01'),
      inStock: true,
      description: 'High-speed desktop memory module kit optimized for latest Intel and AMD boards.'
    },
    {
      id: 58,
      name: 'RGB Liquid CPU Cooler',
      price: 490,
      releaseDate: new Date('2026-02-17'),
      inStock: true,
      description: '240mm AIO liquid cooling system keeping demanding processors frosty.'
    },
    {
      id: 59,
      name: '750W Power Supply Unit',
      price: 420,
      releaseDate: new Date('2025-06-30'),
      inStock: true,
      description: '80 Plus Gold certified fully modular power supply for efficient electricity use.'
    },
    {
      id: 60,
      name: 'ATX Mid-Tower PC Case',
      price: 380,
      releaseDate: new Date('2025-09-12'),
      inStock: true,
      description: 'Tempered glass side panel chassis featuring exceptional mesh airflow design.'
    },
    {
      id: 61,
      name: 'Graphics Card RTX 4070',
      price: 3100,
      releaseDate: new Date('2025-05-25'),
      inStock: false,
      description: 'Advanced desktop GPU enabling ray tracing and AI-accelerated gaming frames.'
    },
    {
      id: 62,
      name: 'Thermal Paste Compound',
      price: 35,
      releaseDate: new Date('2025-02-10'),
      inStock: true,
      description: 'High thermal conductivity paste for CPUs and GPUs ensuring great heat dissipation.'
    },
    {
      id: 63,
      name: 'Anti-Static Wrist Band',
      price: 25,
      releaseDate: new Date('2025-01-15'),
      inStock: true,
      description: 'Grounding strap to protect delicate electronic components from static shock.'
    },
    {
      id: 64,
      name: 'PC Toolkit 60-in-1',
      price: 130,
      releaseDate: new Date('2025-07-19'),
      inStock: true,
      description: 'Precision screwdriver repair set for smartphones, laptops, and game consoles.'
    },
    {
      id: 65,
      name: 'Compressed Air Duster',
      price: 40,
      releaseDate: new Date('2025-03-22'),
      inStock: true,
      description: 'High-pressure canned air safe for clearing dust away from sensitive circuits.'
    },
    {
      id: 66,
      name: 'Electric Cordless Duster',
      price: 220,
      releaseDate: new Date('2026-03-09'),
      inStock: true,
      description: 'Reusable high-power blower代替 canned air for cleaning keyboards and PCs.'
    },
    {
      id: 67,
      name: 'Wi-Fi Range Extender',
      price: 150,
      releaseDate: new Date('2025-08-05'),
      inStock: true,
      description: 'Wall-plug signal booster expanding wireless coverage to dead zones.'
    },
    {
      id: 68,
      name: 'Gigabit Ethernet Switch',
      price: 95,
      releaseDate: new Date('2025-04-14'),
      inStock: true,
      description: '5-port plug-and-play network switch for wired desktop internet expansion.'
    },
    {
      id: 69,
      name: 'Cat6 Ethernet Cable 50ft',
      price: 60,
      releaseDate: new Date('2025-03-01'),
      inStock: true,
      description: 'Long high-speed internet patch cord flat styled for running under carpets.'
    },
    {
      id: 70,
      name: 'Bluetooth 5.3 Adapter',
      price: 45,
      releaseDate: new Date('2025-06-18'),
      inStock: true,
      description: 'Nano USB dongle adding wireless connectivity to old desktop computers.'
    },
    {
      id: 71,
      name: 'Smart Display 8"',
      price: 450,
      releaseDate: new Date('2025-11-05'),
      inStock: true,
      description: 'Voice-controlled assistant screen for managing schedules and smart home products.'
    },
    {
      id: 72,
      name: 'Smart LED Light Strip',
      price: 120,
      releaseDate: new Date('2025-09-29'),
      inStock: true,
      description: 'App-controlled flexible ambient lighting to stick behind desks or monitors.'
    },
    {
      id: 73,
      name: '4K Streaming Stick',
      price: 220,
      releaseDate: new Date('2025-10-12'),
      inStock: true,
      description: 'Compact media player device unlocking popular apps on any basic HDMI TV.'
    },
    {
      id: 74,
      name: 'Uninterruptible Power Supply',
      price: 680,
      releaseDate: new Date('2026-02-04'),
      inStock: true,
      description: 'Battery backup system preventing data loss during unexpected power blackouts.'
    },
    {
      id: 75,
      name: 'Drawing Stylus Pen',
      price: 190,
      releaseDate: new Date('2025-05-15'),
      inStock: true,
      description: 'High precision active pen compatible with multiple touchscreen laptops.'
    },
    {
      id: 76,
      name: 'Laptop Stand Aluminum',
      price: 110,
      releaseDate: new Date('2025-07-22'),
      inStock: true,
      description: 'Ventilated desktop riser lifting laptops to eye level for better posture.'
    },
    {
      id: 77,
      name: 'Phone Desk Stand',
      price: 35,
      releaseDate: new Date('2025-02-18'),
      inStock: true,
      description: 'Foldable pocket-sized cradle for smartphones and mini tablets.'
    },
    {
      id: 78,
      name: 'Wireless Presenter Clicker',
      price: 85,
      releaseDate: new Date('2025-04-20'),
      inStock: true,
      description: 'Presentation remote control with laser pointer for office meetings and lectures.'
    },
    {
      id: 79,
      name: 'Laser Monochrome Printer',
      price: 550,
      releaseDate: new Date('2025-08-31'),
      inStock: true,
      description: 'Fast compact black-and-white laser printer ideal for heavy home document printing.'
    },
    {
      id: 80,
      name: 'Inkjet Color All-in-One',
      price: 390,
      releaseDate: new Date('2025-10-25'),
      inStock: false,
      description: 'Print, scan, and copy machine equipped with wireless smartphone casting.'
    },
    {
      id: 81,
      name: 'A4 Printing Paper Pack',
      price: 30,
      releaseDate: new Date('2025-01-05'),
      inStock: true,
      description: 'High brightness 500-sheet bundle of paper for crisp document printing.'
    },
    {
      id: 82,
      name: 'Paper Shredder Cross-Cut',
      price: 240,
      releaseDate: new Date('2025-06-15'),
      inStock: true,
      description: 'High security confidential file destroyer shredding up to 8 sheets at once.'
    },
    {
      id: 83,
      name: 'External Hard Drive 4TB',
      price: 490,
      releaseDate: new Date('2025-09-02'),
      inStock: true,
      description: 'Massive capacity desktop backup drive formatting easily for Mac and Windows.'
    },
    {
      id: 84,
      name: 'SDXC Memory Card 128GB',
      price: 85,
      releaseDate: new Date('2025-04-10'),
      inStock: true,
      description: 'High speed storage memory card optimized for 4K video recording in cameras.'
    },
    {
      id: 85,
      name: 'MicroSD Card 256GB',
      price: 140,
      releaseDate: new Date('2025-07-11'),
      inStock: true,
      description: 'Expanded storage card including adapter for Nintendo Switch and smartphones.'
    },
    {
      id: 86,
      name: 'USB 3.0 Flash Drive 64GB',
      price: 40,
      releaseDate: new Date('2025-02-02'),
      inStock: true,
      description: 'Pocket-sized metal keychain drive for rapid file sharing.'
    },
    {
      id: 87,
      name: 'Gaming Mechanical Switch Kit',
      price: 110,
      releaseDate: new Date('2025-09-15'),
      inStock: true,
      description: 'Pack of 45 tactile linear clicky switches for custom keyboard building.'
    },
    {
      id: 88,
      name: 'Keycap Puller & Brush',
      price: 20,
      releaseDate: new Date('2025-03-05'),
      inStock: true,
      description: 'Maintenance cleaning tool accessory kit for mechanical computer keyboards.'
    },
    {
      id: 89,
      name: 'Custom Coiled Keyboard Cable',
      price: 130,
      releaseDate: new Date('2025-11-30'),
      inStock: true,
      description: 'Double-sleeved aviator connector cable for aesthetic desk setups.'
    },
    {
      id: 90,
      name: 'Desk Leather Writing Pad',
      price: 120,
      releaseDate: new Date('2025-08-19'),
      inStock: true,
      description: 'Premium synthetic leather desktop protective blotter pad surface.'
    },
    {
      id: 91,
      name: 'Blue Light Blocking Glasses',
      price: 75,
      releaseDate: new Date('2025-05-14'),
      inStock: true,
      description: 'Computer glasses reducing glare and eye strain during late coding sessions.'
    },
    {
      id: 92,
      name: 'Monitor Cleaning Spray Kit',
      price: 35,
      releaseDate: new Date('2025-02-25'),
      inStock: true,
      description: 'Streak-free screen liquid solution bundled with microfiber wiping cloth.'
    },
    {
      id: 93,
      name: 'Wall Mount TV Bracket',
      price: 140,
      releaseDate: new Date('2025-06-08'),
      inStock: true,
      description: 'Heavy duty articulating arm mounting displays from 26 up to 55 inches.'
    },
    {
      id: 94,
      name: 'HDMI 2.1 Cable 6ft',
      price: 50,
      releaseDate: new Date('2025-04-01'),
      inStock: true,
      description: 'Ultra high-speed cord supporting 8K resolutions and high refresh rates.'
    },
    {
      id: 95,
      name: 'DisplayPort to HDMI Adapter',
      price: 45,
      releaseDate: new Date('2025-03-16'),
      inStock: true,
      description: 'Uni-directional converter connecting PC graphics ports to HDMI TVs.'
    },
    {
      id: 96,
      name: 'Magnetic Cable Clips',
      price: 40,
      releaseDate: new Date('2025-07-29'),
      inStock: true,
      description: 'Desktop wire organizer anchor points using magnet locking paths.'
    },
    {
      id: 97,
      name: 'Velcro Cable Ties 50pcs',
      price: 25,
      releaseDate: new Date('2025-01-20'),
      inStock: true,
      description: 'Reusable hook and loop fastening wraps for binding heavy cables together.'
    },
    {
      id: 98,
      name: 'Smart Tag Bluetooth Tracker',
      price: 95,
      releaseDate: new Date('2025-10-10'),
      inStock: true,
      description: 'Mini tracking beacon to easily find your missing keys or laptop bag.'
    },
    {
      id: 99,
      name: 'Laptop Backpack 15.6"',
      price: 180,
      releaseDate: new Date('2025-08-04'),
      inStock: true,
      description: 'Water-resistant travel pack featuring dedicated shockproof tech compartments.'
    },
    {
      id: 100,
      name: 'Hard Drive Enclosure Case',
      price: 65,
      releaseDate: new Date('2025-05-18'),
      inStock: true,
      description: 'Convert any old internal 2.5 inch SATA SSD into a portable external drive.'
    }
  ];
}