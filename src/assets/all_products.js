// ✅ Women product images
import p1_img from '../assets/she1.jpg'
import p3_img from '../assets/she2.jpg'
import p6_img from '../assets/she3.jpg'
import p8_img from '../assets/she4.jpg'
import p10_img from '../assets/she5.jpg'
import p12_img from '../assets/she6.jpg'
import p14_img from '../assets/she7.jpg'
import p16_img from '../assets/she8.jpg'

// ✅ New women images
import p36_img from '../assets/she9.jpg'
import p37_img from '../assets/she10.jpg'
import p38_img from '../assets/she11.jpg'
import p39_img from '../assets/she12.jpg'

// ✅ Men product images
import p2_img from '../assets/men1.webp'
import p4_img from '../assets/me1.jpg'
import p5_img from '../assets/me55.jpg'
import p7_img from '../assets/me4.jpg'
import p9_img from '../assets/me3.jpg'
import p11_img from '../assets/men6.webp'
import p13_img from '../assets/me2.jpg'
import p15_img from '../assets/men8.jpg'

// ✅ New men product images
import p17_img from '../assets/men9.jpg'
import p18_img from '../assets/men10.jpg'
import p19_img from '../assets/men11.jpg'
import p20_img from '../assets/men12.jpg'

// ✅ Kid product images
import p21_img from '../assets/kid1.jpg'
import p23_img from '../assets/kid2.jfif'
import p25_img from '../assets/kid3.jfif'
import p27_img from '../assets/kid4.webp'
import p29_img from '../assets/kid5.jfif'
import p31_img from '../assets/kid6.jfif'
import p33_img from '../assets/kid7.webp'
import p35_img from '../assets/kid8.jfif'

let all_product = [
    // ✅ Women
    { id: 1, name: "Shirt", category: "women", image: p1_img, new_price: 50.0, old_price: 80.5 },
    { id: 3, name: "Jean Top", category: "women", image: p3_img, new_price: 75.0, old_price: 120.0 },
    { id: 6, name: "Jean Top", category: "women", image: p6_img, new_price: 85.0, old_price: 130.0 },
    { id: 8, name: "Pakistani Suit", category: "women", image: p8_img, new_price: 55.0, old_price: 100.0 },
    { id: 10, name: "Kurti", category: "women", image: p10_img, new_price: 88.0, old_price: 135.0 },
    { id: 12, name: "Lehnga", category: "women", image: p12_img, new_price: 99.0, old_price: 160.0 },
    { id: 14, name: "Lehnga", category: "women", image: p14_img, new_price: 52.0, old_price: 85.0 },
    { id: 16, name: "Lehnga", category: "women", image: p16_img, new_price: 73.0, old_price: 110.0 },

    // ✅ Newly added women products
    { id: 36, name: "Hoodie", category: "women", image: p36_img, new_price: 120.0, old_price: 180.0 },
    { id: 37, name: "Sweater", category: "women", image: p37_img, new_price: 95.0, old_price: 140.0 },
    { id: 38, name: "Long Coat", category: "women", image: p38_img, new_price: 85.0, old_price: 130.0 },
    { id: 39, name: "Long Coat", category: "women", image: p39_img, new_price: 110.0, old_price: 170.0 },

    // ✅ Men
    { id: 2, name: "Shirt", category: "men", image:p2_img, new_price: 60.0, old_price: 90.5 },
    { id: 4, name: "Shirt", category: "men", image: p4_img, new_price: 90.0, old_price: 140.0 },
    { id: 5, name: "Shirt Pant", category: "men", image: p5_img, new_price: 45.0, old_price: 70.0 },
    { id: 7, name: "Track Suit", category: "men", image: p7_img, new_price: 95.0, old_price: 150.0 },
    { id: 9, name: "Track Suit", category: "men", image: p9_img, new_price: 70.0, old_price: 110.0 },
    { id: 11, name: "Coat", category: "men", image: p11_img, new_price: 92.0, old_price: 145.0 },
    { id: 13, name: "Shorts", category: "men", image: p13_img, new_price: 40.0, old_price: 65.0 },
    { id: 15, name: "Track Suit", category: "men", image: p15_img, new_price: 78.0, old_price: 115.0 },

    // ✅ New Men Products
    { id: 17, name: "Shirt", category: "men", image: p17_img, new_price: 120.0, old_price: 180.0 },
    { id: 18, name: " Casual Jacket", category: "men", image: p18_img, new_price: 95.0, old_price: 150.0 },
    { id: 19, name: "Shirt", category: "men", image: p19_img, new_price: 85.0, old_price: 130.0 },
    { id: 20, name: "Shirt Pant", category: "men", image: p20_img, new_price: 110.0, old_price: 170.0 },

    // ✅ Kid
    { id: 21, name: "Denim Shirt", category: "kid", image: p21_img, new_price: 85.0, old_price: 140.0 },
    { id: 23, name: "Cargo Pants", category: "kid", image:p23_img , new_price: 88.0, old_price: 130.0 },
    { id: 25, name: "Trousers", category: "kid", image:p25_img , new_price: 76.0, old_price: 120.0 },
    { id: 27, name: "Tank Top", category: "kid", image: p27_img, new_price: 49.0, old_price: 80.0 },
    { id: 29, name: "Formal Pants", category: "kid", image:p29_img, new_price: 98.0, old_price: 160.0 },
    { id: 31, name: "Leather Jacket", category: "kid", image: p31_img, new_price: 150.0, old_price: 250.0 },
    { id: 33, name: "Gym Shorts", category: "kid", image: p33_img, new_price: 55.0, old_price: 90.0 },
    { id: 35, name: "Casual Blazer", category: "kid", image: p35_img, new_price: 105.0, old_price: 170.0 },
]

export default all_product;
