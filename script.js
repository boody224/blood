// Mock Data - Hospitals
const hospitalsData = {
    'New York': [
        {
            name: 'Mount Sinai Hospital',
            address: '1468 Madison Avenue, New York, NY 10029',
            distance: '1.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+'],
            coordinates: { lat: 40.7903, lng: -73.9522 }
        },
        {
            name: 'NewYork-Presbyterian Hospital',
            address: '525 East 68th Street, New York, NY 10065',
            distance: '2.5 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'O-'],
            coordinates: { lat: 40.7648, lng: -73.9542 }
        },
        {
            name: 'NYU Langone Health',
            address: '550 First Avenue, New York, NY 10016',
            distance: '3.8 km',
            bloodTypes: ['A+', 'B+', 'B-', 'AB+', 'O+'],
            coordinates: { lat: 40.7424, lng: -73.9739 }
        },
        {
            name: 'Lenox Hill Hospital',
            address: '100 East 77th Street, New York, NY 10075',
            distance: '4.2 km',
            bloodTypes: ['A+', 'A-', 'B+', 'AB-', 'O+'],
            coordinates: { lat: 40.7738, lng: -73.9596 }
        }
    ],
    'Los Angeles': [
        {
            name: 'Cedars-Sinai Medical Center',
            address: '8700 Beverly Blvd, Los Angeles, CA 90048',
            distance: '1.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 34.0754, lng: -118.3773 }
        },
        {
            name: 'UCLA Medical Center',
            address: '757 Westwood Plaza, Los Angeles, CA 90095',
            distance: '2.8 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'O+'],
            coordinates: { lat: 34.0522, lng: -118.2437 }
        },
        {
            name: 'USC Medical Center',
            address: '1500 San Pablo St, Los Angeles, CA 90033',
            distance: '3.5 km',
            bloodTypes: ['A+', 'B+', 'AB+', 'O+', 'O-'],
            coordinates: { lat: 34.0584, lng: -118.2104 }
        }
    ],
    'Chicago': [
        {
            name: 'Northwestern Memorial Hospital',
            address: '251 E Huron St, Chicago, IL 60611',
            distance: '0.9 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+'],
            coordinates: { lat: 41.8955, lng: -87.6217 }
        },
        {
            name: 'Rush University Medical Center',
            address: '1653 W Congress Pkwy, Chicago, IL 60612',
            distance: '2.3 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'O-'],
            coordinates: { lat: 41.8748, lng: -87.6697 }
        },
        {
            name: 'University of Chicago Medical Center',
            address: '5841 S Maryland Ave, Chicago, IL 60637',
            distance: '4.1 km',
            bloodTypes: ['A+', 'B+', 'B-', 'AB+', 'O+'],
            coordinates: { lat: 41.7886, lng: -87.6043 }
        }
    ],
    'Houston': [
        {
            name: 'Houston Methodist Hospital',
            address: '6565 Fannin St, Houston, TX 77030',
            distance: '1.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 29.7096, lng: -95.3989 }
        },
        {
            name: 'Memorial Hermann Hospital',
            address: '6411 Fannin St, Houston, TX 77030',
            distance: '1.8 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+'],
            coordinates: { lat: 29.7089, lng: -95.3978 }
        },
        {
            name: 'Texas Children\'s Hospital',
            address: '6621 Fannin St, Houston, TX 77030',
            distance: '2.5 km',
            bloodTypes: ['A+', 'B+', 'AB+', 'O+', 'O-'],
            coordinates: { lat: 29.7099, lng: -95.3992 }
        }
    ],
    'Boston': [
        {
            name: 'Massachusetts General Hospital',
            address: '55 Fruit St, Boston, MA 02114',
            distance: '1.3 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+'],
            coordinates: { lat: 42.3631, lng: -71.0686 }
        },
        {
            name: 'Brigham and Women\'s Hospital',
            address: '75 Francis St, Boston, MA 02115',
            distance: '2.7 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'O-'],
            coordinates: { lat: 42.3360, lng: -71.1070 }
        },
        {
            name: 'Beth Israel Deaconess Medical Center',
            address: '330 Brookline Ave, Boston, MA 02215',
            distance: '3.2 km',
            bloodTypes: ['A+', 'B+', 'B-', 'AB+', 'O+'],
            coordinates: { lat: 42.3388, lng: -71.1061 }
        }
    ],
    // محافظات مصر
    'القاهرة': [
        {
            name: 'مستشفى القصر العيني',
            address: 'شارع القصر العيني، القاهرة',
            distance: '1.2 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
            coordinates: { lat: 30.0444, lng: 31.2357 }
        },
        {
            name: 'مستشفى عين شمس التخصصي',
            address: 'شارع رمسيس، العباسية، القاهرة',
            distance: '2.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'O-'],
            coordinates: { lat: 30.0626, lng: 31.2497 }
        },
        {
            name: 'مستشفى الأزهر الجامعي',
            address: 'مدينة نصر، القاهرة',
            distance: '3.8 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-'],
            coordinates: { lat: 30.0444, lng: 31.3357 }
        },
        {
            name: 'مستشفى المعادي العسكري',
            address: 'المعادي، القاهرة',
            distance: '4.2 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'O+', 'AB+'],
            coordinates: { lat: 29.9668, lng: 31.2497 }
        },
        {
            name: 'مستشفى النيل بدراوي',
            address: 'الدقي، القاهرة',
            distance: '2.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-'],
            coordinates: { lat: 30.0444, lng: 31.2089 }
        }
    ],
    'الجيزة': [
        {
            name: 'مستشفى مصر الدولي',
            address: 'شارع الجيزة، محافظة الجيزة',
            distance: '1.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-'],
            coordinates: { lat: 30.0131, lng: 31.2089 }
        },
        {
            name: 'مستشفى دار الفؤاد',
            address: 'مدينة 6 أكتوبر، الجيزة',
            distance: '2.8 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 29.9668, lng: 30.9876 }
        },
        {
            name: 'مستشفى الشرطة',
            address: 'العجوزة، الجيزة',
            distance: '3.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.0626, lng: 31.2089 }
        },
        {
            name: 'مستشفى الجيزة العام',
            address: 'وسط البلد، الجيزة',
            distance: '1.8 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-'],
            coordinates: { lat: 30.0131, lng: 31.2100 }
        },
        {
            name: 'مستشفى الهرم',
            address: 'الهرم، الجيزة',
            distance: '4.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-', 'O-'],
            coordinates: { lat: 29.9773, lng: 31.1325 }
        }
    ],
    'الإسكندرية': [
        {
            name: 'مستشفى الإسكندرية الجامعي',
            address: 'شارع الشاطبي، الإسكندرية',
            distance: '1.2 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-'],
            coordinates: { lat: 31.2001, lng: 29.9187 }
        },
        {
            name: 'مستشفى الرمل',
            address: 'حي الرمل، الإسكندرية',
            distance: '2.3 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-'],
            coordinates: { lat: 31.2100, lng: 29.9200 }
        },
        {
            name: 'مستشفى الشاطبي',
            address: 'شارع الشاطبي، الإسكندرية',
            distance: '1.8 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 31.2001, lng: 29.9187 }
        },
        {
            name: 'مستشفى العامرية',
            address: 'حي العامرية، الإسكندرية',
            distance: '5.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-'],
            coordinates: { lat: 31.1800, lng: 29.9500 }
        },
        {
            name: 'مستشفى سموحة',
            address: 'حي سموحة، الإسكندرية',
            distance: '3.5 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 31.2200, lng: 29.9300 }
        }
    ],
    'المنوفية': [
        {
            name: 'مستشفى شبين الكوم التعليمي',
            address: 'شارع جمال عبد الناصر، شبين الكوم، المنوفية',
            distance: '1.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'O-'],
            coordinates: { lat: 30.5594, lng: 31.0118 }
        },
        {
            name: 'مستشفى أشمون المركزي',
            address: 'مدينة أشمون، المنوفية',
            distance: '2.8 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-'],
            coordinates: { lat: 30.6000, lng: 31.0500 }
        },
        {
            name: 'مستشفى منوف العام',
            address: 'مدينة منوف، المنوفية',
            distance: '3.2 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+'],
            coordinates: { lat: 30.4667, lng: 30.9333 }
        },
        {
            name: 'مستشفى قويسنا',
            address: 'مدينة قويسنا، المنوفية',
            distance: '4.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.5667, lng: 31.0833 }
        },
        {
            name: 'مستشفى بركة السبع',
            address: 'مدينة بركة السبع، المنوفية',
            distance: '5.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-'],
            coordinates: { lat: 30.6167, lng: 31.0333 }
        }
    ],
    'القليوبية': [
        {
            name: 'مستشفى بنها الجامعي',
            address: 'مدينة بنها، القليوبية',
            distance: '1.8 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.4667, lng: 31.1833 }
        },
        {
            name: 'مستشفى شبين القناطر المركزي',
            address: 'شبين القناطر، القليوبية',
            distance: '2.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-', 'O-'],
            coordinates: { lat: 30.3167, lng: 31.3167 }
        },
        {
            name: 'مستشفى طوخ للحميات',
            address: 'مدينة طوخ، القليوبية',
            distance: '2.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.3667, lng: 31.2000 }
        },
        {
            name: 'مستشفى قليوب العام',
            address: 'مدينة قليوب، القليوبية',
            distance: '3.3 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-'],
            coordinates: { lat: 30.4167, lng: 31.2167 }
        },
        {
            name: 'مستشفى الخانكة',
            address: 'مدينة الخانكة، القليوبية',
            distance: '4.2 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'B-'],
            coordinates: { lat: 30.2000, lng: 31.3667 }
        }
    ],
    'الدقهلية': [
        {
            name: 'مستشفى المنصورة الجامعي',
            address: 'المنصورة، الدقهلية',
            distance: '1.2 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-'],
            coordinates: { lat: 31.0408, lng: 31.3785 }
        },
        {
            name: 'مستشفى المنصورة العام',
            address: 'وسط المنصورة، الدقهلية',
            distance: '1.8 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-'],
            coordinates: { lat: 31.0500, lng: 31.3800 }
        },
        {
            name: 'مستشفى بلقاس',
            address: 'مدينة بلقاس، الدقهلية',
            distance: '3.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 31.1000, lng: 31.4167 }
        },
        {
            name: 'مستشفى ميت غمر',
            address: 'مدينة ميت غمر، الدقهلية',
            distance: '4.2 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+'],
            coordinates: { lat: 31.1667, lng: 31.5167 }
        },
        {
            name: 'مستشفى أجا',
            address: 'مدينة أجا، الدقهلية',
            distance: '5.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-', 'O-'],
            coordinates: { lat: 30.9500, lng: 31.3000 }
        }
    ],
    'الشرقية': [
        {
            name: 'مستشفى الزقازيق الجامعي',
            address: 'الزقازيق، الشرقية',
            distance: '1.5 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-'],
            coordinates: { lat: 30.5877, lng: 31.5020 }
        },
        {
            name: 'مستشفى الزقازيق العام',
            address: 'وسط الزقازيق، الشرقية',
            distance: '2.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-'],
            coordinates: { lat: 30.5900, lng: 31.5000 }
        },
        {
            name: 'مستشفى العاشر من رمضان',
            address: 'مدينة العاشر من رمضان، الشرقية',
            distance: '3.8 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.2969, lng: 31.7444 }
        },
        {
            name: 'مستشفى بلبيس',
            address: 'مدينة بلبيس، الشرقية',
            distance: '4.5 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'B-'],
            coordinates: { lat: 30.4167, lng: 31.5667 }
        },
        {
            name: 'مستشفى منيا القمح',
            address: 'مدينة منيا القمح، الشرقية',
            distance: '5.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.6333, lng: 31.4833 }
        }
    ],
    'الغربية': [
        {
            name: 'مستشفى طنطا الجامعي',
            address: 'طنطا، الغربية',
            distance: '1.3 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-'],
            coordinates: { lat: 30.7865, lng: 30.9981 }
        },
        {
            name: 'مستشفى طنطا العام',
            address: 'وسط طنطا، الغربية',
            distance: '1.9 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-'],
            coordinates: { lat: 30.7900, lng: 31.0000 }
        },
        {
            name: 'مستشفى المحلة الكبرى',
            address: 'المحلة الكبرى، الغربية',
            distance: '3.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.9681, lng: 31.1661 }
        },
        {
            name: 'مستشفى زفتى',
            address: 'مدينة زفتى، الغربية',
            distance: '4.1 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'B-'],
            coordinates: { lat: 30.7167, lng: 31.2500 }
        },
        {
            name: 'مستشفى كفر الزيات',
            address: 'مدينة كفر الزيات، الغربية',
            distance: '5.3 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.8333, lng: 31.0000 }
        }
    ],
    'كفر الشيخ': [
        {
            name: 'مستشفى كفر الشيخ الجامعي',
            address: 'كفر الشيخ، كفر الشيخ',
            distance: '1.4 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-'],
            coordinates: { lat: 31.1114, lng: 30.9381 }
        },
        {
            name: 'مستشفى كفر الشيخ العام',
            address: 'وسط كفر الشيخ',
            distance: '2.0 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-'],
            coordinates: { lat: 31.1100, lng: 30.9400 }
        },
        {
            name: 'مستشفى دسوق',
            address: 'مدينة دسوق، كفر الشيخ',
            distance: '3.6 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 31.1486, lng: 30.6453 }
        },
        {
            name: 'مستشفى بلطيم',
            address: 'مدينة بلطيم، كفر الشيخ',
            distance: '4.8 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+'],
            coordinates: { lat: 31.5500, lng: 31.0833 }
        },
        {
            name: 'مستشفى فوه',
            address: 'مدينة فوه، كفر الشيخ',
            distance: '5.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-', 'O-'],
            coordinates: { lat: 31.2000, lng: 30.5500 }
        }
    ],
    'البحيرة': [
        {
            name: 'مستشفى دمنهور العام',
            address: 'دمنهور، البحيرة',
            distance: '1.6 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-'],
            coordinates: { lat: 31.0425, lng: 30.4681 }
        },
        {
            name: 'مستشفى دمنهور الجامعي',
            address: 'دمنهور، البحيرة',
            distance: '2.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-'],
            coordinates: { lat: 31.0400, lng: 30.4700 }
        },
        {
            name: 'مستشفى كفر الدوار',
            address: 'مدينة كفر الدوار، البحيرة',
            distance: '3.9 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 31.1333, lng: 30.1333 }
        },
        {
            name: 'مستشفى إيتاي البارود',
            address: 'إيتاي البارود، البحيرة',
            distance: '4.7 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'B-'],
            coordinates: { lat: 30.8667, lng: 30.3833 }
        },
        {
            name: 'مستشفى رشيد',
            address: 'مدينة رشيد، البحيرة',
            distance: '5.4 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 31.4000, lng: 30.4167 }
        }
    ],
    'أسوان': [
        {
            name: 'مستشفى أسوان الجامعي',
            address: 'أسوان، أسوان',
            distance: '1.3 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-'],
            coordinates: { lat: 24.0889, lng: 32.8998 }
        },
        {
            name: 'مستشفى أسوان العام',
            address: 'وسط أسوان',
            distance: '1.9 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-'],
            coordinates: { lat: 24.0900, lng: 32.9000 }
        },
        {
            name: 'مستشفى كوم أمبو',
            address: 'مدينة كوم أمبو، أسوان',
            distance: '3.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 24.4667, lng: 32.9500 }
        },
        {
            name: 'مستشفى دراو',
            address: 'مدينة دراو، أسوان',
            distance: '4.2 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+'],
            coordinates: { lat: 24.3000, lng: 32.8500 }
        },
        {
            name: 'مستشفى نصر النوبة',
            address: 'مدينة نصر النوبة، أسوان',
            distance: '5.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-', 'O-'],
            coordinates: { lat: 24.1500, lng: 32.8000 }
        }
    ],
    'الأقصر': [
        {
            name: 'مستشفى الأقصر الجامعي',
            address: 'الأقصر، الأقصر',
            distance: '1.4 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'O+', 'O-'],
            coordinates: { lat: 25.6872, lng: 32.6396 }
        },
        {
            name: 'مستشفى الأقصر العام',
            address: 'وسط الأقصر',
            distance: '2.0 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-'],
            coordinates: { lat: 25.6900, lng: 32.6400 }
        },
        {
            name: 'مستشفى أرمنت',
            address: 'مدينة أرمنت، الأقصر',
            distance: '3.7 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 25.6167, lng: 32.5167 }
        },
        {
            name: 'مستشفى إسنا',
            address: 'مدينة إسنا، الأقصر',
            distance: '4.5 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'B-'],
            coordinates: { lat: 25.3000, lng: 32.5500 }
        },
        {
            name: 'مستشفى الطود',
            address: 'مدينة الطود، الأقصر',
            distance: '5.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 25.5333, lng: 32.6000 }
        }
    ],
    'Cairo': [
        {
            name: 'مستشفى شبين الكوم التعليمي',
            address: 'شارع جمال عبد الناصر، قسم شبين الكوم، محافظة المنوفية',
            distance: '1.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'O-'],
            coordinates: { lat: 30.5594, lng: 31.0118 }
        },
        {
            name: 'مستشفى شبين القناطر المركزي',
            address: 'طريق منيا القمح / طريق بنها، مدينة شبين القناطر، محافظة القليوبية',
            distance: '2.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-', 'O-'],
            coordinates: { lat: 30.3167, lng: 31.3167 }
        },
        {
            name: 'مستشفى بنها التأمين الصحي',
            address: 'مدينة بنها، محافظة القليوبية',
            distance: '1.8 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.4667, lng: 31.1833 }
        },
        {
            name: 'مستشفى مصر الدولي',
            address: 'محافظة الجيزة',
            distance: '3.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-'],
            coordinates: { lat: 30.0131, lng: 31.2089 }
        },
        {
            name: 'مستشفى طوخ للحميات',
            address: 'مدينة طوخ، محافظة القليوبية',
            distance: '2.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.3667, lng: 31.2000 }
        }
    ],
    'Egypt': [
        {
            name: 'مستشفى شبين الكوم التعليمي',
            address: 'شارع جمال عبد الناصر، قسم شبين الكوم، محافظة المنوفية',
            distance: '1.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'O-'],
            coordinates: { lat: 30.5594, lng: 31.0118 }
        },
        {
            name: 'مستشفى شبين القناطر المركزي',
            address: 'طريق منيا القمح / طريق بنها، مدينة شبين القناطر، محافظة القليوبية',
            distance: '2.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-', 'O-'],
            coordinates: { lat: 30.3167, lng: 31.3167 }
        },
        {
            name: 'مستشفى بنها التأمين الصحي',
            address: 'مدينة بنها، محافظة القليوبية',
            distance: '1.8 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.4667, lng: 31.1833 }
        },
        {
            name: 'مستشفى مصر الدولي',
            address: 'محافظة الجيزة',
            distance: '3.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-'],
            coordinates: { lat: 30.0131, lng: 31.2089 }
        },
        {
            name: 'مستشفى طوخ للحميات',
            address: 'مدينة طوخ، محافظة القليوبية',
            distance: '2.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.3667, lng: 31.2000 }
        },
        {
            name: 'مستشفى القصر العيني',
            address: 'شارع القصر العيني، القاهرة',
            distance: '0.8 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
            coordinates: { lat: 30.0444, lng: 31.2357 }
        },
        {
            name: 'مستشفى عين شمس التخصصي',
            address: 'شارع رمسيس، العباسية، القاهرة',
            distance: '1.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'O-'],
            coordinates: { lat: 30.0626, lng: 31.2497 }
        },
        {
            name: 'مستشفى الأزهر الجامعي',
            address: 'مدينة نصر، القاهرة',
            distance: '2.3 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-'],
            coordinates: { lat: 30.0444, lng: 31.3357 }
        },
        {
            name: 'مستشفى دار الفؤاد',
            address: 'مدينة 6 أكتوبر، الجيزة',
            distance: '3.5 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 29.9668, lng: 30.9876 }
        },
        {
            name: 'مستشفى النيل بدراوي',
            address: 'الدقي، الجيزة',
            distance: '2.8 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-'],
            coordinates: { lat: 30.0444, lng: 31.2089 }
        },
        {
            name: 'مستشفى الشرطة',
            address: 'العجوزة، الجيزة',
            distance: '3.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.0626, lng: 31.2089 }
        },
        {
            name: 'مستشفى المعادي العسكري',
            address: 'المعادي، القاهرة',
            distance: '4.2 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'O+', 'AB+'],
            coordinates: { lat: 29.9668, lng: 31.2497 }
        }
    ],
    'Default': [
        {
            name: 'مستشفى شبين الكوم التعليمي',
            address: 'شارع جمال عبد الناصر، قسم شبين الكوم، محافظة المنوفية',
            distance: '1.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'O-'],
            coordinates: { lat: 30.5594, lng: 31.0118 }
        },
        {
            name: 'مستشفى شبين القناطر المركزي',
            address: 'طريق منيا القمح / طريق بنها، مدينة شبين القناطر، محافظة القليوبية',
            distance: '2.1 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'B-', 'O-'],
            coordinates: { lat: 30.3167, lng: 31.3167 }
        },
        {
            name: 'مستشفى بنها التأمين الصحي',
            address: 'مدينة بنها، محافظة القليوبية',
            distance: '1.8 km',
            bloodTypes: ['A+', 'A-', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.4667, lng: 31.1833 }
        },
        {
            name: 'مستشفى مصر الدولي',
            address: 'محافظة الجيزة',
            distance: '3.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-'],
            coordinates: { lat: 30.0131, lng: 31.2089 }
        },
        {
            name: 'مستشفى طوخ للحميات',
            address: 'مدينة طوخ، محافظة القليوبية',
            distance: '2.5 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+', 'O-'],
            coordinates: { lat: 30.3667, lng: 31.2000 }
        },
        {
            name: 'مستشفى القصر العيني',
            address: 'شارع القصر العيني، القاهرة',
            distance: '0.8 km',
            bloodTypes: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
            coordinates: { lat: 30.0444, lng: 31.2357 }
        },
        {
            name: 'Mount Sinai Hospital',
            address: '1468 Madison Avenue, New York, NY 10029',
            distance: '1.2 km',
            bloodTypes: ['A+', 'B+', 'O+', 'AB+'],
            coordinates: { lat: 40.7903, lng: -73.9522 }
        },
        {
            name: 'NYU Langone Health',
            address: '550 First Avenue, New York, NY 10016',
            distance: '3.8 km',
            bloodTypes: ['A+', 'B+', 'B-', 'AB+', 'O+'],
            coordinates: { lat: 40.7424, lng: -73.9739 }
        }
    ]
};

// Modal Management
const modals = {
    login: document.getElementById('loginModal'),
    signup: document.getElementById('signupModal'),
    donation: document.getElementById('donationModal')
};

// Open Modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close Modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// User Management System
let isLoggedIn = false;
let currentUser = null;

// Check if user is logged in (simulate with localStorage)
function checkLoginStatus() {
    const savedUser = localStorage.getItem('bloodlink_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isLoggedIn = true;
        updateNavbar();
        return true;
    }
    return false;
}

// Update navbar based on login status
function updateNavbar() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    
    if (isLoggedIn && currentUser) {
        // Replace login/signup with account button
        const displayName = currentUser.name ? currentUser.name.split(' ')[0] : 'Account';
        const bloodTypeIcon = getBloodTypeIcon(currentUser.bloodType);
        loginBtn.textContent = `${bloodTypeIcon} ${displayName}`;
        loginBtn.onclick = () => openModal('accountModal');
        signupBtn.style.display = 'none';
        
        // Update account modal with user data
        updateAccountModal();
    } else {
        // Show login/signup buttons
        loginBtn.textContent = 'Login';
        loginBtn.onclick = () => openModal('loginModal');
        signupBtn.style.display = 'block';
        signupBtn.onclick = () => openModal('signupModal');
    }
}

// Update account modal with user data
function updateAccountModal() {
    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name || 'User';
        document.getElementById('userEmail').textContent = currentUser.email || 'user@email.com';
        
        // Update avatar with blood type icon
        const avatarIcon = document.querySelector('.avatar-icon');
        if (avatarIcon) {
            avatarIcon.textContent = getBloodTypeIcon(currentUser.bloodType);
        }
        
        // Update stats
        const statNumbers = document.querySelectorAll('.stat-number');
        if (statNumbers.length >= 3) {
            statNumbers[0].textContent = currentUser.donations || '0';
            statNumbers[1].textContent = currentUser.bloodType || 'A+';
            statNumbers[2].textContent = currentUser.livesSaved || '0';
        }
    }
}

// Simulate user login
function loginUser(userData) {
    currentUser = userData;
    isLoggedIn = true;
    localStorage.setItem('bloodlink_user', JSON.stringify(userData));
    updateNavbar();
}

// Logout user
function logoutUser() {
    currentUser = null;
    isLoggedIn = false;
    localStorage.removeItem('bloodlink_user');
    updateNavbar();
    closeModal('accountModal');
}

// Get blood type icon
function getBloodTypeIcon(bloodType) {
    const icons = {
        'A+': '🅰️+',
        'A-': '🅰️-',
        'B+': '🅱️+',
        'B-': '🅱️-',
        'AB+': '🆎+',
        'AB-': '🆎-',
        'O+': '⭕+',
        'O-': '⭕-'
    };
    return icons[bloodType] || '🩸';
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Force close any open menus on page load
    document.body.classList.remove('menu-open');
    const navLinksEl = document.getElementById('navLinks');
    const hamburgerEl = document.getElementById('hamburger');
    if (navLinksEl) navLinksEl.classList.remove('active');
    if (hamburgerEl) hamburgerEl.classList.remove('active');
    
    // Check if user is logged in, if not show welcome modal
    if (!checkLoginStatus()) {
        // Show welcome modal for first-time users
        setTimeout(() => {
            openModal('welcomeModal');
        }, 1000);
    }
    // Event Listeners for Buttons (will be updated by updateNavbar)
    updateNavbar();
    document.getElementById('startDonating').addEventListener('click', () => openModal('donationModal'));
    
    // Get Location Button
    document.getElementById('getLocationBtn').addEventListener('click', getCurrentLocation);
    
    // Clear stored coordinates when user manually selects location
    const locationSelect = document.getElementById('location');
    locationSelect.addEventListener('change', function() {
        // Clear stored coordinates when user manually selects
        delete this.dataset.userLat;
        delete this.dataset.userLng;
    });
    
    // Welcome Modal Button
    document.getElementById('getStartedBtn').addEventListener('click', () => {
        closeModal('welcomeModal');
        openModal('signupModal');
    });
    
    // Account Modal Buttons
    document.getElementById('logoutBtn').addEventListener('click', logoutUser);
    document.getElementById('editProfileBtn').addEventListener('click', () => {
        alert('Edit Profile feature coming soon!');
    });
    document.getElementById('donationHistoryBtn').addEventListener('click', () => {
        alert('Donation History feature coming soon!');
    });
    document.getElementById('settingsBtn').addEventListener('click', () => {
        alert('Settings feature coming soon!');
    });

    // Close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            const modalId = e.target.getAttribute('data-modal');
            closeModal(modalId);
        });
    });

    // Switch between login and signup
    document.getElementById('switchToSignup').addEventListener('click', () => {
        closeModal('loginModal');
        openModal('signupModal');
    });

    document.getElementById('switchToLogin').addEventListener('click', () => {
        closeModal('signupModal');
        openModal('loginModal');
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            const modalId = e.target.id;
            closeModal(modalId);
        }
    });

    // Login Form
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        const bloodType = document.getElementById('loginBloodType').value;
        
        // Check if blood type is selected
        if (!bloodType) {
            alert('Please select your blood type');
            return;
        }
        
        // Simulate login with user data
        const userData = {
            name: 'John Doe',
            email: email,
            bloodType: bloodType,
            donations: 5,
            livesSaved: 12
        };
        
        loginUser(userData);
        closeModal('loginModal');
        alert('Login successful! Welcome back.');
    });

    // Signup Form
    document.getElementById('signupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = e.target.querySelector('input[type="text"]').value;
        const email = e.target.querySelector('input[type="email"]').value;
        const bloodType = document.getElementById('signupBloodType').value;
        
        // Check if blood type is selected
        if (!bloodType) {
            alert('Please select your blood type');
            return;
        }
        
        // Simulate signup with user data
        const userData = {
            name: name,
            email: email,
            bloodType: bloodType,
            donations: 0,
            livesSaved: 0
        };
        
        loginUser(userData);
        closeModal('signupModal');
        alert('Account created successfully! Welcome to BloodLink.');
    });

    // Donation Form
    document.getElementById('donationForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const bloodType = document.getElementById('bloodType').value;
        const location = document.getElementById('location').value;
        
        if (!bloodType || !location) {
            alert('Please fill in all fields');
            return;
        }
        
        // Find matching hospitals
        const hospitals = findHospitals(location, bloodType);
        
        if (hospitals.length === 0) {
            alert('No hospitals found in your area. Try a different location.');
            return;
        }
        
        // Display results
        displayHospitals(hospitals, bloodType, location);
        closeModal('donationModal');
        
        // Scroll to results
        document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
    });

// Calculate distance between two coordinates using Haversine formula
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c; // Distance in kilometers
    return distance;
}

// Normalize Arabic text (handle تاء مربوطة variations)
function normalizeArabicText(text) {
    return text
        .trim()
        .toLowerCase()
        .replace(/ة/g, 'ه') // Convert تاء مربوطة to هاء
        .replace(/ى/g, 'ي') // Convert ألف مقصورة to ياء
        .replace(/أ|إ|آ/g, 'ا'); // Normalize alef variations
}

// Get coordinates for a location name
function getLocationCoordinates(locationName) {
    const normalizedLocation = normalizeArabicText(locationName);
    
    // City coordinates database - محافظات مصر
    const cityCoordinates = {
        // القاهرة
        'القاهرة': { lat: 30.0444, lng: 31.2357 },
        'القاهره': { lat: 30.0444, lng: 31.2357 },
        'cairo': { lat: 30.0444, lng: 31.2357 },
        // الجيزة
        'الجيزة': { lat: 30.0131, lng: 31.2089 },
        'الجيزه': { lat: 30.0131, lng: 31.2089 },
        'giza': { lat: 30.0131, lng: 31.2089 },
        // الإسكندرية
        'الإسكندرية': { lat: 31.2001, lng: 29.9187 },
        'الاسكندريه': { lat: 31.2001, lng: 29.9187 },
        'alexandria': { lat: 31.2001, lng: 29.9187 },
        // المنوفية
        'المنوفية': { lat: 30.5594, lng: 31.0118 },
        'المنوفيه': { lat: 30.5594, lng: 31.0118 },
        'منوفية': { lat: 30.5594, lng: 31.0118 },
        'منوفيه': { lat: 30.5594, lng: 31.0118 },
        'شبين الكوم': { lat: 30.5594, lng: 31.0118 },
        'shebin el kom': { lat: 30.5594, lng: 31.0118 },
        // القليوبية
        'القليوبية': { lat: 30.4667, lng: 31.1833 },
        'القليوبيه': { lat: 30.4667, lng: 31.1833 },
        'بنها': { lat: 30.4667, lng: 31.1833 },
        'benha': { lat: 30.4667, lng: 31.1833 },
        'شبين القناطر': { lat: 30.3167, lng: 31.3167 },
        'shebin el qanater': { lat: 30.3167, lng: 31.3167 },
        'طوخ': { lat: 30.3667, lng: 31.2000 },
        'toukh': { lat: 30.3667, lng: 31.2000 },
        // الدقهلية
        'الدقهلية': { lat: 31.0408, lng: 31.3785 },
        'الدقهليه': { lat: 31.0408, lng: 31.3785 },
        'المنصورة': { lat: 31.0408, lng: 31.3785 },
        'المنصوره': { lat: 31.0408, lng: 31.3785 },
        'mansoura': { lat: 31.0408, lng: 31.3785 },
        // الشرقية
        'الشرقية': { lat: 30.5877, lng: 31.5020 },
        'الشرقيه': { lat: 30.5877, lng: 31.5020 },
        'الزقازيق': { lat: 30.5877, lng: 31.5020 },
        'zagazig': { lat: 30.5877, lng: 31.5020 },
        // الغربية
        'الغربية': { lat: 30.7865, lng: 30.9981 },
        'الغربيه': { lat: 30.7865, lng: 30.9981 },
        'طنطا': { lat: 30.7865, lng: 30.9981 },
        'tanta': { lat: 30.7865, lng: 30.9981 },
        // كفر الشيخ
        'كفر الشيخ': { lat: 31.1114, lng: 30.9381 },
        'kafr el sheikh': { lat: 31.1114, lng: 30.9381 },
        // البحيرة
        'البحيرة': { lat: 31.0425, lng: 30.4681 },
        'البحيره': { lat: 31.0425, lng: 30.4681 },
        'دمنهور': { lat: 31.0425, lng: 30.4681 },
        'damanhur': { lat: 31.0425, lng: 30.4681 },
        // أسوان
        'أسوان': { lat: 24.0889, lng: 32.8998 },
        'aswan': { lat: 24.0889, lng: 32.8998 },
        // الأقصر
        'الأقصر': { lat: 25.6872, lng: 32.6396 },
        'الاقصر': { lat: 25.6872, lng: 32.6396 },
        'luxor': { lat: 25.6872, lng: 32.6396 },
        // عام
        'مصر': { lat: 30.0444, lng: 31.2357 },
        'egypt': { lat: 30.0444, lng: 31.2357 },
        // مدن أمريكية
        'new york': { lat: 40.7128, lng: -74.0060 },
        'los angeles': { lat: 34.0522, lng: -118.2437 },
        'chicago': { lat: 41.8781, lng: -87.6298 },
        'houston': { lat: 29.7604, lng: -95.3698 },
        'boston': { lat: 42.3601, lng: -71.0589 }
    };
    
    // Normalize all city keys for comparison
    const normalizedCityMap = {};
    for (const [city, coords] of Object.entries(cityCoordinates)) {
        const normalizedCity = normalizeArabicText(city);
        if (!normalizedCityMap[normalizedCity]) {
            normalizedCityMap[normalizedCity] = coords;
        }
    }
    
    // Try exact match first (after normalization)
    if (normalizedCityMap[normalizedLocation]) {
        return normalizedCityMap[normalizedLocation];
    }
    
    // Try exact match with original text
    if (cityCoordinates[locationName.trim()]) {
        return cityCoordinates[locationName.trim()];
    }
    
    // Try partial match with normalized text
    for (const [normalizedCity, coords] of Object.entries(normalizedCityMap)) {
        const normalizedCityKey = normalizeArabicText(normalizedCity);
        if (normalizedCityKey.includes(normalizedLocation) || normalizedLocation.includes(normalizedCityKey)) {
            return coords;
        }
    }
    
    // Try partial match with original keys
    for (const [city, coords] of Object.entries(cityCoordinates)) {
        const normalizedCity = normalizeArabicText(city);
        if (normalizedCity.includes(normalizedLocation) || normalizedLocation.includes(normalizedCity)) {
            return coords;
        }
    }
    
    // Default to Cairo if not found
    return { lat: 30.0444, lng: 31.2357 };
}

// Find Hospitals based on location proximity
function findHospitals(location, bloodType) {
    // Normalize location input
    const normalizedLocation = location.trim();
    
    // Check if location select has stored coordinates (from getCurrentLocation)
    const locationSelect = document.getElementById('location');
    let searchCoords;
    
    if (locationSelect && locationSelect.dataset.userLat && locationSelect.dataset.userLng) {
        // Use stored coordinates if available (more accurate)
        searchCoords = {
            lat: parseFloat(locationSelect.dataset.userLat),
            lng: parseFloat(locationSelect.dataset.userLng)
        };
    } else {
        // Get coordinates for the search location name
        searchCoords = getLocationCoordinates(normalizedLocation);
    }
    
    // Collect all hospitals from all cities
    let allHospitals = [];
    for (const city in hospitalsData) {
        if (city !== 'Default') {
            hospitalsData[city].forEach(hospital => {
                allHospitals.push({
                    ...hospital,
                    sourceCity: city
                });
            });
        }
    }
    
    // Calculate distance for each hospital and add it to the hospital object
    allHospitals = allHospitals.map(hospital => {
        const distance = calculateDistance(
            searchCoords.lat,
            searchCoords.lng,
            hospital.coordinates.lat,
            hospital.coordinates.lng
        );
        return {
            ...hospital,
            calculatedDistance: distance
        };
    });
    
    // Filter by blood type if specified
    if (bloodType) {
        allHospitals = allHospitals.filter(hospital => 
            hospital.bloodTypes.includes(bloodType)
        );
    }
    
    // Sort by distance (closest first)
    allHospitals.sort((a, b) => a.calculatedDistance - b.calculatedDistance);
    
    // Update distance display to show calculated distance
    allHospitals = allHospitals.map(hospital => {
        const distanceKm = hospital.calculatedDistance;
        let distanceDisplay;
        if (distanceKm < 1) {
            distanceDisplay = `${Math.round(distanceKm * 1000)} m`;
        } else if (distanceKm < 10) {
            distanceDisplay = `${distanceKm.toFixed(1)} km`;
        } else {
            distanceDisplay = `${Math.round(distanceKm)} km`;
        }
        return {
            ...hospital,
            distance: distanceDisplay
        };
    });
    
    // Return top 10 closest hospitals
    return allHospitals.slice(0, 10);
}

// Display Hospitals
function displayHospitals(hospitals, bloodType, location) {
    const resultsSection = document.getElementById('resultsSection');
    const hospitalsGrid = document.getElementById('hospitalsGrid');
    const selectedBloodType = document.getElementById('selectedBloodType');
    const selectedLocation = document.getElementById('selectedLocation');
    
    // Update info
    selectedBloodType.textContent = bloodType;
    selectedLocation.textContent = location;
    
    // Clear previous results
    hospitalsGrid.innerHTML = '';
    
    // Create hospital cards
    hospitals.forEach((hospital, index) => {
        const card = createHospitalCard(hospital, bloodType, index);
        hospitalsGrid.appendChild(card);
    });
    
    // Show results section
    resultsSection.classList.remove('hidden');
}

// Create Hospital Card
function createHospitalCard(hospital, bloodType, index) {
    const card = document.createElement('div');
    card.className = 'hospital-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    // Store hospital data in data attributes for better security
    card.dataset.hospitalName = hospital.name;
    card.dataset.hospitalAddress = hospital.address;
    card.dataset.hospitalLat = hospital.coordinates.lat;
    card.dataset.hospitalLng = hospital.coordinates.lng;
    card.dataset.bloodType = bloodType;
    
    card.innerHTML = `
        <div class="hospital-icon">
            🏥
        </div>
        <div class="hospital-info">
            <h3 class="hospital-name">${hospital.name}</h3>
            <p class="hospital-address">${hospital.address}</p>
            <div class="hospital-distance">
                <span>📍</span>
                <span>${hospital.distance} away</span>
            </div>
        </div>
        <div class="hospital-meta">
            <div class="blood-availability">
                ${bloodType} Available
            </div>
            <div class="hospital-buttons">
                <button class="btn-navigate" data-action="navigate">
                    🧭 Get Directions
                </button>
                <button class="btn-view-location" data-action="view">
                    📍 View Location
                </button>
            </div>
        </div>
    `;
    
    // Add event listeners to buttons
    const navigateBtn = card.querySelector('.btn-navigate');
    const viewBtn = card.querySelector('.btn-view-location');
    
    navigateBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        const name = card.dataset.hospitalName;
        const address = card.dataset.hospitalAddress;
        const lat = parseFloat(card.dataset.hospitalLat);
        const lng = parseFloat(card.dataset.hospitalLng);
        navigateToHospital(name, address, lat, lng);
    });
    
    viewBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        const name = card.dataset.hospitalName;
        const address = card.dataset.hospitalAddress;
        const lat = parseFloat(card.dataset.hospitalLat);
        const lng = parseFloat(card.dataset.hospitalLng);
        viewHospitalLocation(name, address, lat, lng);
    });
    
    return card;
}

// Navigate to Hospital
function navigateToHospital(name, address, lat, lng) {
    // Encode hospital name and address for URL
    const encodedName = encodeURIComponent(name);
    const encodedAddress = encodeURIComponent(address);
    
    // Try to get user's current location for better directions
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            // Success callback
            function(position) {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;
                
                // Open Google Maps with user location as origin and hospital coordinates as destination
                const url = `https://www.google.com/maps/dir/${userLat},${userLng}/${lat},${lng}`;
                window.open(url, '_blank');
            },
            // Error callback - fallback to destination only
            function(error) {
                console.log('Location access denied, using destination only');
                // Open Google Maps with hospital coordinates as destination
                const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
                window.open(url, '_blank');
            },
            // Options
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 300000
            }
        );
    } else {
        // Fallback if geolocation is not supported - use destination only
        const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
        window.open(url, '_blank');
    }
}

// View Hospital Location (without directions)
function viewHospitalLocation(name, address, lat, lng) {
    // Encode hospital address for URL
    const encodedAddress = encodeURIComponent(address);
    
    // Open Google Maps showing the hospital location
    // Using coordinates for accurate location
    const url = `https://www.google.com/maps/@${lat},${lng},17z`;
    window.open(url, '_blank');
}

// Get Current Location
function getCurrentLocation() {
    const locationBtn = document.getElementById('getLocationBtn');
    const locationSelect = document.getElementById('location');
    
    // Check if geolocation is supported
    if (!navigator.geolocation) {
        alert('Geolocation is not supported by this browser.');
        return;
    }
    
    // Disable button and show loading
    locationBtn.disabled = true;
    locationBtn.innerHTML = '⏳';
    locationSelect.disabled = true;
    
    // Get current position
    navigator.geolocation.getCurrentPosition(
        // Success callback
        function(position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            
            // Use reverse geocoding to get city name
            reverseGeocode(lat, lng);
        },
        // Error callback
        function(error) {
            console.error('Error getting location:', error);
            
            // Reset button
            locationBtn.disabled = false;
            locationBtn.innerHTML = '📍';
            locationSelect.disabled = false;
            
            // Show error message based on error code
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    alert('Location access denied. Please enter your location manually.');
                    break;
                case error.POSITION_UNAVAILABLE:
                    alert('Location information unavailable. Please enter your location manually.');
                    break;
                case error.TIMEOUT:
                    alert('Location request timed out. Please enter your location manually.');
                    break;
                default:
                    alert('An unknown error occurred. Please enter your location manually.');
                    break;
            }
        },
        // Options
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000 // 5 minutes
        }
    );
}

// Reverse Geocoding using a simple approach
function reverseGeocode(lat, lng) {
    const locationBtn = document.getElementById('getLocationBtn');
    const locationSelect = document.getElementById('location');
    
    // Find closest city based on coordinates - محافظات مصر
    const cityCoordinates = {
        'القاهرة': { lat: 30.0444, lng: 31.2357 },
        'Cairo': { lat: 30.0444, lng: 31.2357 },
        'الجيزة': { lat: 30.0131, lng: 31.2089 },
        'Giza': { lat: 30.0131, lng: 31.2089 },
        'الإسكندرية': { lat: 31.2001, lng: 29.9187 },
        'Alexandria': { lat: 31.2001, lng: 29.9187 },
        'المنوفية': { lat: 30.5594, lng: 31.0118 },
        'شبين الكوم': { lat: 30.5594, lng: 31.0118 },
        'القليوبية': { lat: 30.4667, lng: 31.1833 },
        'بنها': { lat: 30.4667, lng: 31.1833 },
        'الدقهلية': { lat: 31.0408, lng: 31.3785 },
        'المنصورة': { lat: 31.0408, lng: 31.3785 },
        'الشرقية': { lat: 30.5877, lng: 31.5020 },
        'الزقازيق': { lat: 30.5877, lng: 31.5020 },
        'الغربية': { lat: 30.7865, lng: 30.9981 },
        'طنطا': { lat: 30.7865, lng: 30.9981 },
        'كفر الشيخ': { lat: 31.1114, lng: 30.9381 },
        'البحيرة': { lat: 31.0425, lng: 30.4681 },
        'دمنهور': { lat: 31.0425, lng: 30.4681 },
        'أسوان': { lat: 24.0889, lng: 32.8998 },
        'الأقصر': { lat: 25.6872, lng: 32.6396 },
        'New York': { lat: 40.7128, lng: -74.0060 },
        'Los Angeles': { lat: 34.0522, lng: -118.2437 },
        'Chicago': { lat: 41.8781, lng: -87.6298 },
        'Houston': { lat: 29.7604, lng: -95.3698 },
        'Boston': { lat: 42.3601, lng: -71.0589 }
    };
    
    // Map city names to select option values
    const cityToSelectValue = {
        'Cairo': 'القاهرة',
        'Giza': 'الجيزة',
        'Alexandria': 'الإسكندرية',
        'شبين الكوم': 'المنوفية',
        'بنها': 'القليوبية',
        'المنصورة': 'الدقهلية',
        'الزقازيق': 'الشرقية',
        'طنطا': 'الغربية',
        'دمنهور': 'البحيرة'
    };
    
    // Find closest city
    let closestCity = 'القاهرة';
    let minDistance = Infinity;
    
    for (const [city, coords] of Object.entries(cityCoordinates)) {
        const distance = calculateDistance(lat, lng, coords.lat, coords.lng);
        if (distance < minDistance) {
            minDistance = distance;
            closestCity = city;
        }
    }
    
    // Map to select value if needed
    const selectValue = cityToSelectValue[closestCity] || closestCity;
    
    // Set the location select to closest city if within reasonable distance (50km)
    if (minDistance < 50) {
        // Try to find matching option
        const options = locationSelect.options;
        for (let i = 0; i < options.length; i++) {
            if (options[i].value === selectValue || options[i].value === closestCity) {
                locationSelect.selectedIndex = i;
                break;
            }
        }
    }
    
    // Store coordinates for use in search
    locationSelect.dataset.userLat = lat;
    locationSelect.dataset.userLng = lng;
    
    // Reset button
    locationBtn.disabled = false;
    locationBtn.innerHTML = '📍';
    locationSelect.disabled = false;
    
    // Show success message
    alert(`تم تحديد موقعك! سيتم عرض المستشفيات القريبة من ${selectValue}`);
}

    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    function toggleMenu() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        
        // Manage body scroll without affecting layout
        if (navLinks.classList.contains('active')) {
            document.body.classList.add('menu-open');
        } else {
            document.body.classList.remove('menu-open');
        }
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.classList.remove('menu-open');
    }

    hamburger.addEventListener('click', toggleMenu);
    
    // Close menu button
    const closeMenuBtn = document.getElementById('closeMenu');
    closeMenuBtn.addEventListener('click', closeMenu);

    // Close menu when clicking on the overlay (navLinks background)
    navLinks.addEventListener('click', (e) => {
        if (e.target === navLinks) {
            closeMenu();
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });

    // Close menu when clicking nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Update active link
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Close mobile menu
            closeMenu();
        });
    });

    // Close menu when window is resized to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

    // Ensure menu-open class is removed on page load
    document.body.classList.remove('menu-open');
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        // Check if menu is open and click is outside menu elements
        if (navLinks.classList.contains('active')) {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                closeMenu();
            }
        }
    });

    // Force close menu on page load/refresh
    window.addEventListener('load', () => {
        closeMenu();
    });
});