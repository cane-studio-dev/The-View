// بيانات المنيو الأساسية (الأسعار الحالية) — تُحمَّل مرة واحدة من لوحة التحكم
export const SEED = {
 "store": {
  "name": "ذا فيو",
  "tagline": "مطعم وكافيه • ركن الكريب والبرجر والوجبات",
  "phone": "01041456440",
  "whatsapp": "201041456440",
  "address": "أول شارع الثورة – بجوار أبو سمرة الحلاق",
  "open": true,
  "eta": "40-60",
  "announcement": "",
  "minOrder": 0
 },
 "zones": [
  {
   "id": "z1",
   "name": "وسط البلد",
   "fee": 10,
   "active": true
  },
  {
   "id": "z2",
   "name": "المناطق القريبة",
   "fee": 15,
   "active": true
  },
  {
   "id": "z3",
   "name": "المناطق البعيدة",
   "fee": 25,
   "active": true
  }
 ],
 "banners": [
  {
   "id": "b1",
   "title": "عروض الطلبة",
   "text": "وجبات من 40 جنيه بس",
   "icon": "sandwich",
   "active": true
  },
  {
   "id": "b2",
   "title": "وجبة العيلة 600",
   "text": "15 قطعة + كول سلو + خبز + بطاطس",
   "icon": "bucket",
   "active": true
  }
 ],
 "categories": [
  {
   "id": "c1",
   "name": "عيش فرنساوي (فراخ)",
   "icon": "sandwich",
   "student": false,
   "items": [
    {
     "id": "i1",
     "name": "بانيه",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 75
    },
    {
     "id": "i2",
     "name": "كريسبي",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 75
    },
    {
     "id": "i3",
     "name": "شيش",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 75
    },
    {
     "id": "i4",
     "name": "مشوي صدور",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i5",
     "name": "فاهيتا",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i6",
     "name": "سوبر كرنش",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i7",
     "name": "كوردن بلو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i8",
     "name": "زنجر",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i9",
     "name": "شاورما فراخ",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i10",
     "name": "ايطاليانو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i11",
     "name": "تشكن هالبينو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    }
   ]
  },
  {
   "id": "c2",
   "name": "السوري",
   "icon": "fries",
   "student": false,
   "items": [
    {
     "id": "i12",
     "name": "بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 35
      },
      {
       "label": "وسط",
       "p": 25
      }
     ]
    },
    {
     "id": "i13",
     "name": "بطاطس شاورما",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 70
      },
      {
       "label": "وسط",
       "p": 50
      }
     ]
    },
    {
     "id": "i14",
     "name": "بطاطس شيش",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 70
      },
      {
       "label": "وسط",
       "p": 50
      }
     ]
    },
    {
     "id": "i15",
     "name": "بطاطس فاهيتا",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 70
      },
      {
       "label": "وسط",
       "p": 50
      }
     ]
    },
    {
     "id": "i16",
     "name": "بطاطس استربس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 70
      },
      {
       "label": "وسط",
       "p": 50
      }
     ]
    },
    {
     "id": "i17",
     "name": "بطاطس بانيه",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 60
      },
      {
       "label": "وسط",
       "p": 40
      }
     ]
    },
    {
     "id": "i18",
     "name": "بطاطس كبدة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 45
      },
      {
       "label": "وسط",
       "p": 35
      }
     ]
    },
    {
     "id": "i19",
     "name": "بطاطس زنجر",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 75
      },
      {
       "label": "وسط",
       "p": 45
      }
     ]
    },
    {
     "id": "i20",
     "name": "بطاطس مكس جبن",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 40
      },
      {
       "label": "وسط",
       "p": 35
      }
     ]
    },
    {
     "id": "i21",
     "name": "بطاطس سجق",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    },
    {
     "id": "i22",
     "name": "بطاطس هوت دوج",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    }
   ]
  },
  {
   "id": "c3",
   "name": "ساندوتشات اللحوم",
   "icon": "hotdog",
   "student": false,
   "items": [
    {
     "id": "i23",
     "name": "كفتة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 70
    },
    {
     "id": "i24",
     "name": "هوت دوج",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 65
    },
    {
     "id": "i25",
     "name": "كبدة اسكندراني",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i26",
     "name": "سجق",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 55
    },
    {
     "id": "i27",
     "name": "شاورما لحم",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    }
   ]
  },
  {
   "id": "c4",
   "name": "الوجبات",
   "icon": "skewer",
   "student": false,
   "items": [
    {
     "id": "i28",
     "name": "وجبة شيش",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 150
    },
    {
     "id": "i29",
     "name": "وجبة مشوي صدور",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 150
    },
    {
     "id": "i30",
     "name": "وجبة ميكس جريل",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 170
    }
   ]
  },
  {
   "id": "c5",
   "name": "عيش كيزر",
   "icon": "roll",
   "student": false,
   "items": [
    {
     "id": "i31",
     "name": "جراند تشكن",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i32",
     "name": "تشكن ذا فيو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": true,
     "price": 120
    },
    {
     "id": "i33",
     "name": "سندوتش ماجنم",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 130
    },
    {
     "id": "i34",
     "name": "توستر",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 120
    }
   ]
  },
  {
   "id": "c6",
   "name": "مكرونات",
   "icon": "pasta",
   "student": false,
   "items": [
    {
     "id": "i35",
     "name": "بولونيز",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i36",
     "name": "نجرسكو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 90
    },
    {
     "id": "i37",
     "name": "مكس تشكن",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 95
    },
    {
     "id": "i38",
     "name": "الفريدو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 95
    },
    {
     "id": "i39",
     "name": "كرانشي",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 90
    },
    {
     "id": "i40",
     "name": "مكرونة صوص أبيض سادة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i41",
     "name": "مكرونة صوص أحمر سادة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    }
   ]
  },
  {
   "id": "c7",
   "name": "كريبات الفراخ",
   "icon": "crepe",
   "student": false,
   "items": [
    {
     "id": "i42",
     "name": "بانية",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 90
    },
    {
     "id": "i43",
     "name": "كرسبي",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 90
    },
    {
     "id": "i44",
     "name": "شيش طاووق",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i45",
     "name": "شاورما فراخ",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i46",
     "name": "شوي صدور",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i47",
     "name": "فاهيتا فراخ",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i48",
     "name": "زنجر",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i49",
     "name": "سوبر كرانشي",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i50",
     "name": "كوردن بلو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i51",
     "name": "ذا فيو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 120
    },
    {
     "id": "i52",
     "name": "ميكس تشيكن",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 110
    },
    {
     "id": "i53",
     "name": "تشكن تكساس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i54",
     "name": "ايطاليانو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i55",
     "name": "تشكن استربس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 90
    }
   ]
  },
  {
   "id": "c8",
   "name": "كريبات اللحوم",
   "icon": "crepe",
   "student": false,
   "items": [
    {
     "id": "i56",
     "name": "كريب سجق",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i57",
     "name": "كريب هوت دوج",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i58",
     "name": "كريب شاورما لحم",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 85
    },
    {
     "id": "i59",
     "name": "كريب فاهيتا لحم",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 85
    },
    {
     "id": "i60",
     "name": "كريب مشكل لحوم",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 90
    },
    {
     "id": "i61",
     "name": "كريب كفتة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 85
    },
    {
     "id": "i62",
     "name": "إضافة جبنة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 10
    }
   ]
  },
  {
   "id": "c9",
   "name": "كريبات الجبن",
   "icon": "cheese",
   "student": false,
   "items": [
    {
     "id": "i63",
     "name": "مشكل جبن",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    },
    {
     "id": "i64",
     "name": "كريب بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    },
    {
     "id": "i65",
     "name": "مشكل جبن بالبطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    }
   ]
  },
  {
   "id": "c10",
   "name": "برجر لحم",
   "icon": "burger",
   "student": false,
   "items": [
    {
     "id": "i66",
     "name": "برجر كلاسيك",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 70
    },
    {
     "id": "i67",
     "name": "برجر جبنة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i68",
     "name": "برجر بيج تيستي",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i69",
     "name": "برجر مشروم",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 70
    },
    {
     "id": "i70",
     "name": "برجر ذا فيو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": true,
     "price": 85
    },
    {
     "id": "i71",
     "name": "برجر باربكيو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i72",
     "name": "برجر دبل",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 110
    },
    {
     "id": "i73",
     "name": "قنبلة برجر",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    }
   ]
  },
  {
   "id": "c11",
   "name": "الحلو",
   "icon": "waffle",
   "student": false,
   "items": [
    {
     "id": "i74",
     "name": "كريب نوتيلا",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i75",
     "name": "كريب نوتيلا موز",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 55
    },
    {
     "id": "i76",
     "name": "كريب ذا فيو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": true,
     "price": 60
    },
    {
     "id": "i77",
     "name": "وافل نوتيلا",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 70
    },
    {
     "id": "i78",
     "name": "وافل نوتيلا فواكه",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 80
    },
    {
     "id": "i79",
     "name": "وافل ذا فيو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": true,
     "price": 90
    },
    {
     "id": "i80",
     "name": "ساندوتش حلاوة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 20
    }
   ]
  },
  {
   "id": "c12",
   "name": "ريزو",
   "icon": "rice",
   "student": false,
   "items": [
    {
     "id": "i81",
     "name": "ريزو فاهيتا",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 110
      },
      {
       "label": "وسط",
       "p": 75
      }
     ]
    },
    {
     "id": "i82",
     "name": "ريزو كرانشي",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 100
      },
      {
       "label": "وسط",
       "p": 70
      }
     ]
    },
    {
     "id": "i83",
     "name": "ريزو كبدة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 100
      },
      {
       "label": "وسط",
       "p": 70
      }
     ]
    },
    {
     "id": "i84",
     "name": "ريزو شاورما فراخ",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 100
      },
      {
       "label": "وسط",
       "p": 75
      }
     ]
    },
    {
     "id": "i85",
     "name": "ريزو بانية",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 100
      },
      {
       "label": "وسط",
       "p": 70
      }
     ]
    },
    {
     "id": "i86",
     "name": "ريزو شيش",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 110
      },
      {
       "label": "وسط",
       "p": 75
      }
     ]
    },
    {
     "id": "i87",
     "name": "ريزو مكس فراخ",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 120
      },
      {
       "label": "وسط",
       "p": 80
      }
     ]
    },
    {
     "id": "i88",
     "name": "ريزو ذا فيو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 125
      },
      {
       "label": "وسط",
       "p": 85
      }
     ]
    },
    {
     "id": "i89",
     "name": "ريزو استريبس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 100
      },
      {
       "label": "وسط",
       "p": 70
      }
     ]
    },
    {
     "id": "i90",
     "name": "ريزو سادة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 45
      },
      {
       "label": "وسط",
       "p": 30
      }
     ]
    }
   ]
  },
  {
   "id": "c13",
   "name": "وجبات فرايد تشيكن",
   "icon": "bucket",
   "student": false,
   "items": [
    {
     "id": "i91",
     "name": "وجبة التوفير",
     "desc": "12 قطعة + بطاطس + خبز + كول سلو",
     "img": "",
     "soldOut": false,
     "hot": true,
     "price": 500
    },
    {
     "id": "i92",
     "name": "وجبة العيلة",
     "desc": "15 قطعة + كول سلو + خبز + بطاطس",
     "img": "",
     "soldOut": false,
     "hot": true,
     "price": 600
    },
    {
     "id": "i93",
     "name": "وجبة الصحاب",
     "desc": "9 قطع + بطاطس + كول سلو + خبز",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 420
    },
    {
     "id": "i94",
     "name": "وجبة الأكيل",
     "desc": "قطعتين استربس + قطعتين بروست",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 160
    },
    {
     "id": "i95",
     "name": "قطعة بروست",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 45
    }
   ]
  },
  {
   "id": "c14",
   "name": "بوكسات",
   "icon": "box",
   "student": false,
   "items": [
    {
     "id": "i96",
     "name": "سناك بوكس",
     "desc": "2 قطعة + بطاطس + خبز + صوص",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 100
    },
    {
     "id": "i97",
     "name": "ديز بوكس",
     "desc": "3 قطع + بطاطس + خبز + كول سلو",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 135
    },
    {
     "id": "i98",
     "name": "مكس بوكس",
     "desc": "3 قطع + 4 استربس + بطاطس + 2 خبز + كول سلو + كانز",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 250
    }
   ]
  },
  {
   "id": "c15",
   "name": "إضافات",
   "icon": "bottles",
   "student": false,
   "items": [
    {
     "id": "i99",
     "name": "كول سلو",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 25
    },
    {
     "id": "i100",
     "name": "بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 30
      },
      {
       "label": "وسط",
       "p": 20
      }
     ]
    },
    {
     "id": "i101",
     "name": "بطاطس بالسيدر",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 35
      },
      {
       "label": "وسط",
       "p": 25
      }
     ]
    },
    {
     "id": "i102",
     "name": "بطاطس موتزاريلا",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 35
      },
      {
       "label": "وسط",
       "p": 25
      }
     ]
    },
    {
     "id": "i103",
     "name": "بطاطس فريسكس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "prices": [
      {
       "label": "كبير",
       "p": 35
      },
      {
       "label": "وسط",
       "p": 25
      }
     ]
    },
    {
     "id": "i104",
     "name": "صوصات",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 5
    },
    {
     "id": "i105",
     "name": "مياه",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 10
    },
    {
     "id": "i106",
     "name": "مخلل",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 10
    },
    {
     "id": "i107",
     "name": "كانز",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 20
    },
    {
     "id": "i108",
     "name": "لتر بيبسي",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 35
    }
   ]
  },
  {
   "id": "c16",
   "name": "المشروبات",
   "icon": "cup",
   "student": false,
   "items": [
    {
     "id": "i109",
     "name": "شاي",
     "desc": "ساخن",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 10
    },
    {
     "id": "i110",
     "name": "قهوة",
     "desc": "ساخن",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 15
    },
    {
     "id": "i111",
     "name": "يانسون",
     "desc": "ساخن",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 10
    },
    {
     "id": "i112",
     "name": "نعناع",
     "desc": "ساخن",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 10
    },
    {
     "id": "i113",
     "name": "ليمون نعناع",
     "desc": "ساخن",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 30
    },
    {
     "id": "i114",
     "name": "مانجو",
     "desc": "بارد",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    },
    {
     "id": "i115",
     "name": "جوافة",
     "desc": "بارد",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    },
    {
     "id": "i116",
     "name": "صن شاين",
     "desc": "بارد",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 35
    },
    {
     "id": "i117",
     "name": "آيس كوفي",
     "desc": "بارد",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i118",
     "name": "ميلك شيك أوريو",
     "desc": "بارد",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i119",
     "name": "كوب تلج",
     "desc": "بارد",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 10
    }
   ]
  },
  {
   "id": "c17",
   "name": "عروض الطلبة — سندوتشات سوري",
   "icon": "fries",
   "student": true,
   "items": [
    {
     "id": "i120",
     "name": "بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 25
    },
    {
     "id": "i121",
     "name": "مكس جبن",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 35
    },
    {
     "id": "i122",
     "name": "بطاطس بانيه",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    },
    {
     "id": "i123",
     "name": "بطاطس كبدة",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    },
    {
     "id": "i124",
     "name": "بطاطس شاورما",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i125",
     "name": "بطاطس شيش",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i126",
     "name": "بطاطس فاهيتا",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i127",
     "name": "بطاطس استربس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i128",
     "name": "بطاطس زنجر",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i129",
     "name": "بطاطس سجق",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    },
    {
     "id": "i130",
     "name": "بطاطس هوت دوج",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    }
   ]
  },
  {
   "id": "c18",
   "name": "عروض الطلبة — سندوتشات",
   "icon": "sandwich",
   "student": true,
   "items": [
    {
     "id": "i131",
     "name": "كفتة + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i132",
     "name": "سجق + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i133",
     "name": "كبدة + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i134",
     "name": "برجر + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i135",
     "name": "مكس جبن",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 40
    },
    {
     "id": "i136",
     "name": "مكس جبن + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    }
   ]
  },
  {
   "id": "c19",
   "name": "عروض الطلبة — كريب",
   "icon": "crepe",
   "student": true,
   "items": [
    {
     "id": "i137",
     "name": "كريب بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 35
    },
    {
     "id": "i138",
     "name": "كريب بانيه + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i139",
     "name": "كريب استربس + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 60
    },
    {
     "id": "i140",
     "name": "شيش / شاورما / فاهيتا + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 60
    },
    {
     "id": "i141",
     "name": "مكس فراخ + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 70
    },
    {
     "id": "i142",
     "name": "كفتة + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    },
    {
     "id": "i143",
     "name": "سجق + بطاطس",
     "desc": "",
     "img": "",
     "soldOut": false,
     "hot": false,
     "price": 50
    }
   ]
  }
 ],
 "version": 1
};
