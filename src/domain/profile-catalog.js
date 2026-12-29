// Generated from the live IDCHOICE production Worker catalog.
// This module is a testable/domain export. The authoritative runtime catalog
// remains embedded in src/worker/index.js and must be kept in sync.
const RAW = [
  {
    "key": "personal",
    "title": "ข้อมูลส่วนบุคคล",
    "title_en": "Personal Information",
    "risk_level": "L2",
    "fields": [
      {
        "key": "profile_image",
        "label": "รูปโปรไฟล์",
        "type": "image",
        "risk_level": "L2"
      },
      {
        "key": "prefix",
        "label": "คำนำหน้า",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "first_name",
        "label": "ชื่อจริง",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "last_name",
        "label": "นามสกุล",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "nickname",
        "label": "ชื่อเล่น",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "preferred_name",
        "label": "ชื่อที่ต้องการให้เรียก",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "birth_date",
        "label": "วันเดือนปีเกิด",
        "type": "date",
        "risk_level": "L2"
      },
      {
        "key": "age",
        "label": "อายุ",
        "type": "auto",
        "risk_level": "L2"
      },
      {
        "key": "gender",
        "label": "เพศ",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "ชาย",
          "หญิง",
          "ไม่ระบุ",
          "อื่น ๆ"
        ]
      },
      {
        "key": "pronouns",
        "label": "สรรพนาม",
        "type": "select_text",
        "risk_level": "L2",
        "options": [
          "เขา/เขา",
          "เธอ/เธอ",
          "พวกเขา/พวกเขา",
          "ใช้ชื่อแทนสรรพนาม",
          "อื่น ๆ"
        ]
      },
      {
        "key": "nationality",
        "label": "สัญชาติ",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "ไทย",
          "อื่น ๆ"
        ]
      },
      {
        "key": "ethnicity",
        "label": "เชื้อชาติ",
        "type": "select_text",
        "risk_level": "L2",
        "options": [
          "ไทย",
          "จีน",
          "มลายู",
          "อื่น ๆ",
          "ไม่ประสงค์ระบุ"
        ]
      },
      {
        "key": "religion",
        "label": "ศาสนา",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "พุทธ",
          "คริสต์",
          "อิสลาม",
          "ฮินดู",
          "อื่น ๆ",
          "ไม่ประสงค์ระบุ"
        ]
      },
      {
        "key": "marital_status",
        "label": "สถานภาพสมรส",
        "type": "radio",
        "risk_level": "L2",
        "options": [
          "โสด",
          "สมรส",
          "หย่าร้าง",
          "หม้าย",
          "แยกกันอยู่",
          "ไม่ประสงค์ระบุ"
        ]
      },
      {
        "key": "languages",
        "label": "ภาษาที่ใช้",
        "type": "checkbox",
        "risk_level": "L2",
        "options": [
          "ไทย",
          "อังกฤษ",
          "จีน",
          "ญี่ปุ่น",
          "เกาหลี",
          "อื่น ๆ"
        ]
      },
      {
        "key": "introduction",
        "label": "คำแนะนำตัว",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "personality_traits",
        "label": "ลักษณะนิสัย",
        "type": "checkbox",
        "risk_level": "L2",
        "options": [
          "เป็นมิตร",
          "รอบคอบ",
          "ชอบเข้าสังคม",
          "รักความสงบ",
          "สร้างสรรค์",
          "มีความเป็นผู้นำ",
          "ปรับตัวเก่ง",
          "อื่น ๆ"
        ]
      },
      {
        "key": "likes",
        "label": "สิ่งที่ชอบ",
        "type": "tags",
        "risk_level": "L2"
      },
      {
        "key": "dislikes",
        "label": "สิ่งที่ไม่ชอบ",
        "type": "tags",
        "risk_level": "L2"
      }
    ]
  },
  {
    "key": "contact",
    "title": "ข้อมูลการติดต่อ",
    "title_en": "Contact Information",
    "risk_level": "L2",
    "fields": [
      {
        "key": "email",
        "label": "อีเมลสำหรับติดต่อ (แยกจากอีเมลเข้าสู่ระบบ)",
        "type": "email",
        "risk_level": "L2"
      },
      {
        "key": "phone",
        "label": "เบอร์โทรศัพท์",
        "type": "phone",
        "risk_level": "L2"
      },
      {
        "key": "alternate_phone",
        "label": "เบอร์โทรศัพท์สำรอง",
        "type": "phone",
        "risk_level": "L2"
      },
      {
        "key": "line_id",
        "label": "LINE ID",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "facebook",
        "label": "Facebook",
        "type": "url",
        "risk_level": "L2"
      },
      {
        "key": "instagram",
        "label": "Instagram",
        "type": "url",
        "risk_level": "L2"
      },
      {
        "key": "tiktok",
        "label": "TikTok",
        "type": "url",
        "risk_level": "L2"
      },
      {
        "key": "website",
        "label": "เว็บไซต์ส่วนตัว",
        "type": "url",
        "risk_level": "L2"
      },
      {
        "key": "current_address",
        "label": "ที่อยู่ปัจจุบัน",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "province",
        "label": "จังหวัด",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "กรุงเทพมหานคร",
          "กระบี่",
          "กาญจนบุรี",
          "กาฬสินธุ์",
          "กำแพงเพชร",
          "ขอนแก่น",
          "จันทบุรี",
          "ฉะเชิงเทรา",
          "ชลบุรี",
          "ชัยนาท",
          "ชัยภูมิ",
          "ชุมพร",
          "เชียงราย",
          "เชียงใหม่",
          "ตรัง",
          "ตราด",
          "ตาก",
          "นครนายก",
          "นครปฐม",
          "นครพนม",
          "นครราชสีมา",
          "นครศรีธรรมราช",
          "นครสวรรค์",
          "นนทบุรี",
          "นราธิวาส",
          "น่าน",
          "บึงกาฬ",
          "บุรีรัมย์",
          "ปทุมธานี",
          "ประจวบคีรีขันธ์",
          "ปราจีนบุรี",
          "ปัตตานี",
          "พระนครศรีอยุธยา",
          "พะเยา",
          "พังงา",
          "พัทลุง",
          "พิจิตร",
          "พิษณุโลก",
          "เพชรบุรี",
          "เพชรบูรณ์",
          "แพร่",
          "ภูเก็ต",
          "มหาสารคาม",
          "มุกดาหาร",
          "แม่ฮ่องสอน",
          "ยโสธร",
          "ยะลา",
          "ร้อยเอ็ด",
          "ระนอง",
          "ระยอง",
          "ราชบุรี",
          "ลพบุรี",
          "ลำปาง",
          "ลำพูน",
          "เลย",
          "ศรีสะเกษ",
          "สกลนคร",
          "สงขลา",
          "สตูล",
          "สมุทรปราการ",
          "สมุทรสงคราม",
          "สมุทรสาคร",
          "สระแก้ว",
          "สระบุรี",
          "สิงห์บุรี",
          "สุโขทัย",
          "สุพรรณบุรี",
          "สุราษฎร์ธานี",
          "สุรินทร์",
          "หนองคาย",
          "หนองบัวลำภู",
          "อ่างทอง",
          "อำนาจเจริญ",
          "อุดรธานี",
          "อุตรดิตถ์",
          "อุทัยธานี",
          "อุบลราชธานี"
        ]
      },
      {
        "key": "district",
        "label": "อำเภอ",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "อื่น ๆ"
        ]
      },
      {
        "key": "subdistrict",
        "label": "ตำบล",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "อื่น ๆ"
        ]
      },
      {
        "key": "postal_code",
        "label": "รหัสไปรษณีย์",
        "type": "number",
        "risk_level": "L2"
      },
      {
        "key": "country",
        "label": "ประเทศ",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "ประเทศไทย",
          "มาเลเซีย",
          "สิงคโปร์",
          "อินโดนีเซีย",
          "เวียดนาม",
          "ฟิลิปปินส์",
          "จีน",
          "ญี่ปุ่น",
          "เกาหลีใต้",
          "อินเดีย",
          "ออสเตรเลีย",
          "นิวซีแลนด์",
          "สหรัฐอเมริกา",
          "แคนาดา",
          "สหราชอาณาจักร",
          "ฝรั่งเศส",
          "เยอรมนี",
          "สวิตเซอร์แลนด์",
          "อื่น ๆ"
        ]
      },
      {
        "key": "preferred_contact_channel",
        "label": "ช่องทางติดต่อที่สะดวก",
        "type": "radio",
        "risk_level": "L2",
        "options": [
          "โทรศัพท์",
          "อีเมล",
          "LINE",
          "SMS",
          "อื่น ๆ"
        ]
      }
    ]
  },
  {
    "key": "family",
    "title": "ข้อมูลครอบครัว",
    "title_en": "Family Information",
    "risk_level": "L3",
    "fields": [
      {
        "key": "family_status",
        "label": "สถานภาพครอบครัว",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "อยู่กับครอบครัว",
          "อยู่คนเดียว",
          "อยู่กับคู่สมรส",
          "อยู่กับญาติ",
          "อื่น ๆ"
        ]
      },
      {
        "key": "family_member_count",
        "label": "จำนวนสมาชิกในครอบครัว",
        "type": "number",
        "risk_level": "L3"
      },
      {
        "key": "father_name",
        "label": "ชื่อบิดา",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "father_occupation",
        "label": "อาชีพบิดา",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "mother_name",
        "label": "ชื่อมารดา",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "mother_occupation",
        "label": "อาชีพมารดา",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "siblings_count",
        "label": "จำนวนพี่น้อง",
        "type": "number",
        "risk_level": "L3"
      },
      {
        "key": "birth_order",
        "label": "ลำดับการเป็นบุตร",
        "type": "number",
        "risk_level": "L3"
      },
      {
        "key": "spouse_information",
        "label": "ข้อมูลคู่สมรส",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "children_count",
        "label": "จำนวนบุตร",
        "type": "number",
        "risk_level": "L3"
      },
      {
        "key": "living_with",
        "label": "บุคคลที่อาศัยอยู่ด้วย",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "emergency_contact",
        "label": "ผู้ติดต่อฉุกเฉิน",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "emergency_phone",
        "label": "เบอร์โทรศัพท์ผู้ติดต่อฉุกเฉิน",
        "type": "phone",
        "risk_level": "L3"
      },
      {
        "key": "emergency_relationship",
        "label": "ความสัมพันธ์กับผู้ติดต่อฉุกเฉิน",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "บิดา/มารดา",
          "คู่สมรส",
          "บุตร",
          "พี่น้อง",
          "ญาติ",
          "เพื่อน",
          "อื่น ๆ"
        ]
      }
    ]
  },
  {
    "key": "health",
    "title": "ข้อมูลสุขภาพและการแพทย์",
    "title_en": "Health & Medical Information",
    "risk_level": "L4",
    "fields": [
      {
        "key": "blood_type",
        "label": "กรุ๊ปเลือด",
        "type": "dropdown",
        "risk_level": "L4",
        "options": [
          "A",
          "B",
          "AB",
          "O",
          "ไม่ทราบ",
          "ไม่ประสงค์ระบุ"
        ]
      },
      {
        "key": "height_cm",
        "label": "ส่วนสูง (cm)",
        "type": "number",
        "risk_level": "L4"
      },
      {
        "key": "weight_kg",
        "label": "น้ำหนัก (kg)",
        "type": "number",
        "risk_level": "L4"
      },
      {
        "key": "chronic_conditions",
        "label": "โรคประจำตัว",
        "type": "textarea",
        "risk_level": "L4"
      },
      {
        "key": "illness_history",
        "label": "ประวัติการเจ็บป่วย",
        "type": "textarea",
        "risk_level": "L4"
      },
      {
        "key": "surgery_history",
        "label": "ประวัติการผ่าตัด",
        "type": "textarea",
        "risk_level": "L4"
      },
      {
        "key": "drug_allergies",
        "label": "ประวัติการแพ้ยา",
        "type": "textarea",
        "risk_level": "L4"
      },
      {
        "key": "food_allergies",
        "label": "ประวัติการแพ้อาหาร",
        "type": "textarea",
        "risk_level": "L4"
      },
      {
        "key": "current_medications",
        "label": "ยาที่กำลังรับประทาน",
        "type": "repeater",
        "risk_level": "L4"
      },
      {
        "key": "vaccination_history",
        "label": "ประวัติการฉีดวัคซีน",
        "type": "repeater",
        "risk_level": "L4"
      },
      {
        "key": "treatment_history",
        "label": "ประวัติการรักษา",
        "type": "textarea",
        "risk_level": "L4"
      },
      {
        "key": "hospital",
        "label": "โรงพยาบาลที่ใช้บริการ",
        "type": "text",
        "risk_level": "L4"
      },
      {
        "key": "personal_doctor",
        "label": "แพทย์ประจำตัว",
        "type": "text",
        "risk_level": "L4"
      },
      {
        "key": "medical_entitlement",
        "label": "สิทธิการรักษา",
        "type": "dropdown",
        "risk_level": "L4",
        "options": [
          "บัตรทอง",
          "ประกันสังคม",
          "สิทธิข้าราชการ",
          "ประกันเอกชน",
          "ชำระเอง",
          "อื่น ๆ",
          "ไม่ประสงค์ระบุ"
        ]
      },
      {
        "key": "health_insurance",
        "label": "ประกันสุขภาพ",
        "type": "text",
        "risk_level": "L4"
      },
      {
        "key": "exercise_type",
        "label": "การออกกำลังกาย",
        "type": "dropdown",
        "risk_level": "L4",
        "options": [
          "ไม่ออกกำลังกาย",
          "เดิน",
          "วิ่ง",
          "ฟิตเนส",
          "ว่ายน้ำ",
          "โยคะ",
          "กีฬา",
          "อื่น ๆ"
        ]
      },
      {
        "key": "average_sleep_hours",
        "label": "ชั่วโมงการนอนเฉลี่ย",
        "type": "number",
        "risk_level": "L4"
      },
      {
        "key": "eating_habits",
        "label": "พฤติกรรมการรับประทานอาหาร",
        "type": "checkbox",
        "risk_level": "L4",
        "options": [
          "รับประทานอาหารครบมื้อ",
          "รับประทานอาหารไม่เป็นเวลา",
          "ควบคุมอาหาร",
          "รับประทานอาหารเสริม",
          "อื่น ๆ",
          "ไม่ประสงค์ระบุ"
        ]
      },
      {
        "key": "health_limitations",
        "label": "ข้อจำกัดด้านสุขภาพ",
        "type": "textarea",
        "risk_level": "L4"
      },
      {
        "key": "mental_health_notes",
        "label": "ข้อมูลสุขภาพจิตที่ต้องการบันทึก",
        "type": "textarea",
        "risk_level": "L4"
      }
    ]
  },
  {
    "key": "education",
    "title": "ข้อมูลการศึกษา",
    "title_en": "Education Information",
    "risk_level": "L2",
    "fields": [
      {
        "key": "highest_education",
        "label": "ระดับการศึกษาสูงสุด",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "ประถมศึกษา",
          "มัธยมศึกษาตอนต้น",
          "มัธยมศึกษาตอนปลาย",
          "ปวช.",
          "ปวส.",
          "อนุปริญญา",
          "ปริญญาตรี",
          "ปริญญาโท",
          "ปริญญาเอก",
          "อื่น ๆ"
        ]
      },
      {
        "key": "institution",
        "label": "ชื่อสถานศึกษา",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "faculty",
        "label": "คณะ",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "major",
        "label": "สาขาวิชา",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "concentration",
        "label": "วิชาเอก",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "minor",
        "label": "วิชาโท",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "class_level",
        "label": "ระดับชั้น",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "อนุบาล",
          "ประถมศึกษา",
          "มัธยมศึกษาตอนต้น",
          "มัธยมศึกษาตอนปลาย",
          "ปวช.",
          "ปวส.",
          "ปริญญาตรี",
          "ปริญญาโท",
          "ปริญญาเอก",
          "อื่น ๆ"
        ]
      },
      {
        "key": "year_of_study",
        "label": "ชั้นปี",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "ปี 1",
          "ปี 2",
          "ปี 3",
          "ปี 4",
          "ปี 5",
          "ปี 6",
          "ปี 7",
          "อื่น ๆ"
        ]
      },
      {
        "key": "enrollment_year",
        "label": "ปีที่เข้าศึกษา",
        "type": "year",
        "risk_level": "L2"
      },
      {
        "key": "graduation_year",
        "label": "ปีที่สำเร็จการศึกษา",
        "type": "year",
        "risk_level": "L2"
      },
      {
        "key": "gpa",
        "label": "เกรดเฉลี่ย (GPA)",
        "type": "number",
        "risk_level": "L2"
      },
      {
        "key": "previous_education",
        "label": "ประวัติการศึกษาก่อนหน้า",
        "type": "repeater",
        "risk_level": "L2"
      },
      {
        "key": "training_courses",
        "label": "หลักสูตรที่เคยอบรม",
        "type": "repeater",
        "risk_level": "L2"
      },
      {
        "key": "certificates",
        "label": "ใบประกาศนียบัตร",
        "type": "file",
        "risk_level": "L2"
      },
      {
        "key": "language_proficiency",
        "label": "ความสามารถทางภาษา",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "พื้นฐาน",
          "ปานกลาง",
          "ดี",
          "ดีมาก",
          "คล่องแคล่ว",
          "เจ้าของภาษา"
        ]
      },
      {
        "key": "language_test_score",
        "label": "ผลสอบภาษา",
        "type": "number_file",
        "risk_level": "L2"
      },
      {
        "key": "academic_portfolio",
        "label": "ผลงานทางการศึกษา",
        "type": "url_file",
        "risk_level": "L2"
      },
      {
        "key": "scholarships",
        "label": "ทุนการศึกษา",
        "type": "textarea",
        "risk_level": "L2"
      }
    ]
  },
  {
    "key": "employment",
    "title": "ข้อมูลการทำงานและอาชีพ",
    "title_en": "Career & Employment",
    "risk_level": "L3",
    "fields": [
      {
        "key": "employment_status",
        "label": "สถานะการทำงาน",
        "type": "radio",
        "risk_level": "L3",
        "options": [
          "ทำงานประจำ",
          "ทำงานอิสระ",
          "เจ้าของกิจการ",
          "ว่างงาน",
          "นักเรียน/นักศึกษา",
          "เกษียณ",
          "อื่น ๆ"
        ]
      },
      {
        "key": "current_occupation",
        "label": "อาชีพปัจจุบัน",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "job_title",
        "label": "ตำแหน่งงาน",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "company_name",
        "label": "ชื่อบริษัท",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "business_type",
        "label": "ประเภทธุรกิจ",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "เทคโนโลยี",
          "การเงิน",
          "การศึกษา",
          "สุขภาพ",
          "ค้าปลีก",
          "บริการ",
          "การผลิต",
          "เกษตรกรรม",
          "ขนส่งและโลจิสติกส์",
          "ท่องเที่ยว",
          "อสังหาริมทรัพย์",
          "อื่น ๆ"
        ]
      },
      {
        "key": "department",
        "label": "แผนก",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "years_of_service",
        "label": "อายุงาน",
        "type": "number",
        "risk_level": "L3"
      },
      {
        "key": "start_date",
        "label": "วันที่เริ่มทำงาน",
        "type": "date",
        "risk_level": "L3"
      },
      {
        "key": "work_mode",
        "label": "รูปแบบการทำงาน",
        "type": "radio",
        "risk_level": "L3",
        "options": [
          "ที่สำนักงาน",
          "ทำงานระยะไกล",
          "Hybrid",
          "อิสระ",
          "อื่น ๆ"
        ]
      },
      {
        "key": "work_history",
        "label": "ประวัติการทำงาน",
        "type": "repeater",
        "risk_level": "L3"
      },
      {
        "key": "salary",
        "label": "เงินเดือน",
        "type": "number",
        "risk_level": "L3"
      },
      {
        "key": "work_skills",
        "label": "ทักษะในการทำงาน",
        "type": "tags",
        "risk_level": "L3"
      },
      {
        "key": "career_goals",
        "label": "เป้าหมายในอาชีพ",
        "type": "textarea",
        "risk_level": "L3"
      },
      {
        "key": "career_interests",
        "label": "อาชีพที่สนใจ",
        "type": "checkbox",
        "risk_level": "L3",
        "options": [
          "พนักงานประจำ",
          "ผู้ประกอบการ",
          "Freelance",
          "งานราชการ",
          "นักวิจัย",
          "งานด้านเทคโนโลยี",
          "อื่น ๆ"
        ]
      },
      {
        "key": "resume",
        "label": "Resume",
        "type": "file",
        "risk_level": "L3"
      },
      {
        "key": "portfolio",
        "label": "Portfolio",
        "type": "url_file",
        "risk_level": "L3"
      },
      {
        "key": "employment_certificate",
        "label": "หนังสือรับรองการทำงาน",
        "type": "file",
        "risk_level": "L3"
      }
    ]
  },
  {
    "key": "financial",
    "title": "ข้อมูลทางการเงิน",
    "title_en": "Financial Information",
    "risk_level": "L4",
    "fields": [
      {
        "key": "monthly_income",
        "label": "รายได้ต่อเดือน",
        "type": "number",
        "risk_level": "L4"
      },
      {
        "key": "additional_income",
        "label": "รายได้เสริม",
        "type": "number",
        "risk_level": "L4"
      },
      {
        "key": "monthly_expenses",
        "label": "ค่าใช้จ่ายต่อเดือน",
        "type": "number",
        "risk_level": "L4"
      },
      {
        "key": "recurring_expenses",
        "label": "ค่าใช้จ่ายประจำ",
        "type": "repeater",
        "risk_level": "L4"
      },
      {
        "key": "savings",
        "label": "เงินออม",
        "type": "number",
        "risk_level": "L4"
      },
      {
        "key": "investments",
        "label": "เงินลงทุน",
        "type": "number",
        "risk_level": "L4"
      },
      {
        "key": "investment_types",
        "label": "ประเภทการลงทุน",
        "type": "checkbox",
        "risk_level": "L4",
        "options": [
          "หุ้น",
          "กองทุนรวม",
          "พันธบัตร",
          "อสังหาริมทรัพย์",
          "ทองคำ",
          "สินทรัพย์ดิจิทัล",
          "อื่น ๆ"
        ]
      },
      {
        "key": "debts",
        "label": "หนี้สิน",
        "type": "number",
        "risk_level": "L4"
      },
      {
        "key": "savings_goals",
        "label": "เป้าหมายการออม",
        "type": "textarea",
        "risk_level": "L4"
      },
      {
        "key": "financial_goals",
        "label": "เป้าหมายทางการเงิน",
        "type": "textarea",
        "risk_level": "L4"
      },
      {
        "key": "bank_account_types",
        "label": "ประเภทบัญชีที่ใช้",
        "type": "checkbox",
        "risk_level": "L4",
        "options": [
          "ออมทรัพย์",
          "กระแสรายวัน",
          "ฝากประจำ",
          "เงินฝากสกุลต่างประเทศ",
          "อื่น ๆ"
        ]
      },
      {
        "key": "currency",
        "label": "สกุลเงินที่ใช้",
        "type": "dropdown",
        "risk_level": "L4",
        "options": [
          "THB - บาทไทย",
          "USD - ดอลลาร์สหรัฐ",
          "EUR - ยูโร",
          "GBP - ปอนด์สเตอร์ลิง",
          "JPY - เยนญี่ปุ่น",
          "CNY - หยวนจีน",
          "SGD - ดอลลาร์สิงคโปร์",
          "MYR - ริงกิตมาเลเซีย",
          "อื่น ๆ"
        ]
      },
      {
        "key": "insurance_types",
        "label": "ประเภทประกัน",
        "type": "checkbox",
        "risk_level": "L4",
        "options": [
          "ประกันชีวิต",
          "ประกันสุขภาพ",
          "ประกันอุบัติเหตุ",
          "ประกันรถยนต์",
          "ประกันทรัพย์สิน",
          "อื่น ๆ"
        ]
      },
      {
        "key": "installments",
        "label": "ภาระผ่อนชำระ",
        "type": "repeater",
        "risk_level": "L4"
      }
    ]
  },
  {
    "key": "skills",
    "title": "ข้อมูลทักษะและความสามารถ",
    "title_en": "Skills & Abilities",
    "risk_level": "L1",
    "fields": [
      {
        "key": "computer_skills",
        "label": "ทักษะด้านคอมพิวเตอร์",
        "type": "tags",
        "risk_level": "L1"
      },
      {
        "key": "language_skills",
        "label": "ทักษะด้านภาษา",
        "type": "repeater",
        "risk_level": "L1"
      },
      {
        "key": "communication_skill",
        "label": "ทักษะการสื่อสาร",
        "type": "rating",
        "risk_level": "L1",
        "options": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ]
      },
      {
        "key": "teamwork_skill",
        "label": "ทักษะการทำงานเป็นทีม",
        "type": "rating",
        "risk_level": "L1",
        "options": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ]
      },
      {
        "key": "problem_solving_skill",
        "label": "ทักษะการแก้ปัญหา",
        "type": "rating",
        "risk_level": "L1",
        "options": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ]
      },
      {
        "key": "technical_skills",
        "label": "ทักษะด้านเทคนิค",
        "type": "tags",
        "risk_level": "L1"
      },
      {
        "key": "art_skills",
        "label": "ทักษะด้านศิลปะ",
        "type": "tags",
        "risk_level": "L1"
      },
      {
        "key": "sports_skills",
        "label": "ทักษะด้านกีฬา",
        "type": "tags",
        "risk_level": "L1"
      },
      {
        "key": "software_skills",
        "label": "โปรแกรมที่ใช้งานได้",
        "type": "tags",
        "risk_level": "L1"
      },
      {
        "key": "tools_skills",
        "label": "เครื่องมือที่ใช้งานได้",
        "type": "tags",
        "risk_level": "L1"
      },
      {
        "key": "special_abilities",
        "label": "ความสามารถพิเศษ",
        "type": "textarea",
        "risk_level": "L1"
      },
      {
        "key": "skill_certificates",
        "label": "ใบรับรองทักษะ",
        "type": "file",
        "risk_level": "L1"
      },
      {
        "key": "expertise_level",
        "label": "ระดับความเชี่ยวชาญ",
        "type": "dropdown",
        "risk_level": "L1",
        "options": [
          "เริ่มต้น",
          "พื้นฐาน",
          "ปานกลาง",
          "เชี่ยวชาญ",
          "ผู้เชี่ยวชาญ"
        ]
      },
      {
        "key": "work_samples",
        "label": "ตัวอย่างผลงาน",
        "type": "url_file",
        "risk_level": "L1"
      }
    ]
  },
  {
    "key": "interests",
    "title": "ข้อมูลความสนใจและงานอดิเรก",
    "title_en": "Interests & Hobbies",
    "risk_level": "L1",
    "fields": [
      {
        "key": "hobbies",
        "label": "งานอดิเรก",
        "type": "checkbox",
        "risk_level": "L1",
        "options": [
          "อ่านหนังสือ",
          "ทำอาหาร",
          "ถ่ายภาพ",
          "ท่องเที่ยว",
          "ปลูกต้นไม้",
          "ฟังเพลง",
          "เล่นเกม",
          "ออกกำลังกาย",
          "อื่น ๆ"
        ]
      },
      {
        "key": "favorite_sports",
        "label": "กีฬาที่ชอบ",
        "type": "checkbox",
        "risk_level": "L1",
        "options": [
          "ฟุตบอล",
          "แบดมินตัน",
          "ว่ายน้ำ",
          "วิ่ง",
          "บาสเกตบอล",
          "วอลเลย์บอล",
          "อื่น ๆ"
        ]
      },
      {
        "key": "favorite_music",
        "label": "เพลงที่ชอบ",
        "type": "text",
        "risk_level": "L1"
      },
      {
        "key": "music_genres",
        "label": "แนวเพลงที่ชอบ",
        "type": "checkbox",
        "risk_level": "L1",
        "options": [
          "Pop",
          "Rock",
          "Jazz",
          "Classical",
          "Hip-hop",
          "ลูกทุ่ง",
          "ลูกกรุง",
          "อื่น ๆ"
        ]
      },
      {
        "key": "favorite_movies",
        "label": "ภาพยนตร์ที่ชอบ",
        "type": "text",
        "risk_level": "L1"
      },
      {
        "key": "book_genres",
        "label": "ประเภทหนังสือที่ชอบ",
        "type": "checkbox",
        "risk_level": "L1",
        "options": [
          "นิยาย",
          "ธุรกิจ",
          "วิทยาศาสตร์",
          "ประวัติศาสตร์",
          "พัฒนาตนเอง",
          "การเงิน",
          "อื่น ๆ"
        ]
      },
      {
        "key": "games",
        "label": "เกมที่เล่น",
        "type": "tags",
        "risk_level": "L1"
      },
      {
        "key": "favorite_foods",
        "label": "อาหารที่ชอบ",
        "type": "tags",
        "risk_level": "L1"
      },
      {
        "key": "favorite_drinks",
        "label": "เครื่องดื่มที่ชอบ",
        "type": "tags",
        "risk_level": "L1"
      },
      {
        "key": "favorite_animals",
        "label": "สัตว์ที่ชอบ",
        "type": "checkbox",
        "risk_level": "L1",
        "options": [
          "สุนัข",
          "แมว",
          "นก",
          "ปลา",
          "กระต่าย",
          "อื่น ๆ"
        ]
      },
      {
        "key": "favorite_places",
        "label": "สถานที่ที่ชอบ",
        "type": "textarea",
        "risk_level": "L1"
      },
      {
        "key": "free_time_activities",
        "label": "กิจกรรมยามว่าง",
        "type": "textarea",
        "risk_level": "L1"
      },
      {
        "key": "favorite_people",
        "label": "บุคคลที่ชื่นชอบ",
        "type": "text",
        "risk_level": "L1"
      },
      {
        "key": "special_interests",
        "label": "สิ่งที่สนใจเป็นพิเศษ",
        "type": "tags",
        "risk_level": "L1"
      }
    ]
  },
  {
    "key": "lifestyle",
    "title": "ข้อมูลไลฟ์สไตล์และพฤติกรรม",
    "title_en": "Lifestyle & Habits",
    "risk_level": "L3",
    "fields": [
      {
        "key": "wake_up_time",
        "label": "เวลาตื่นนอน",
        "type": "time",
        "risk_level": "L3"
      },
      {
        "key": "sleep_time",
        "label": "เวลานอน",
        "type": "time",
        "risk_level": "L3"
      },
      {
        "key": "work_study_time",
        "label": "เวลาทำงานหรือเรียน",
        "type": "time",
        "risk_level": "L3"
      },
      {
        "key": "lifestyle_type",
        "label": "รูปแบบการใช้ชีวิต",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "เรียบง่าย",
          "เร่งรีบ",
          "ยืดหยุ่น",
          "ชอบเข้าสังคม",
          "ชอบความสงบ",
          "อื่น ๆ"
        ]
      },
      {
        "key": "weekly_exercise",
        "label": "การออกกำลังกายต่อสัปดาห์",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "ไม่ออกกำลังกาย",
          "1–2 วัน/สัปดาห์",
          "3–4 วัน/สัปดาห์",
          "5 วันขึ้นไป/สัปดาห์"
        ]
      },
      {
        "key": "diet_types",
        "label": "รูปแบบอาหาร",
        "type": "checkbox",
        "risk_level": "L3",
        "options": [
          "อาหารทั่วไป",
          "มังสวิรัติ",
          "วีแกน",
          "ฮาลาล",
          "คีโต",
          "เจ",
          "อื่น ๆ"
        ]
      },
      {
        "key": "eating_behavior",
        "label": "พฤติกรรมการรับประทานอาหาร",
        "type": "textarea",
        "risk_level": "L3"
      },
      {
        "key": "daily_transport",
        "label": "การเดินทางประจำวัน",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "รถยนต์",
          "รถจักรยานยนต์",
          "รถโดยสารสาธารณะ",
          "รถไฟฟ้า/รถไฟ",
          "เดิน",
          "จักรยาน",
          "อื่น ๆ"
        ]
      },
      {
        "key": "free_time_use",
        "label": "การใช้เวลาว่าง",
        "type": "textarea",
        "risk_level": "L3"
      },
      {
        "key": "technology_habits",
        "label": "พฤติกรรมการใช้เทคโนโลยี",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "ใช้งานพื้นฐาน",
          "ใช้งานเป็นประจำ",
          "ใช้งานขั้นสูง",
          "ใช้งานเพื่อการทำงาน",
          "อื่น ๆ"
        ]
      },
      {
        "key": "smoking",
        "label": "การสูบบุหรี่",
        "type": "radio_decline",
        "risk_level": "L3",
        "options": [
          "สูบ",
          "ไม่สูบ",
          "เคยสูบ",
          "ไม่ประสงค์ระบุ"
        ]
      },
      {
        "key": "alcohol",
        "label": "การดื่มเครื่องดื่มแอลกอฮอล์",
        "type": "radio_decline",
        "risk_level": "L3",
        "options": [
          "ดื่ม",
          "ไม่ดื่ม",
          "ดื่มเป็นบางครั้ง",
          "ไม่ประสงค์ระบุ"
        ]
      },
      {
        "key": "pets",
        "label": "สัตว์เลี้ยง",
        "type": "repeater",
        "risk_level": "L3"
      },
      {
        "key": "life_improvements",
        "label": "สิ่งที่ต้องการปรับปรุงในชีวิต",
        "type": "textarea",
        "risk_level": "L3"
      }
    ]
  },
  {
    "key": "goals",
    "title": "ข้อมูลเป้าหมายและแผนชีวิต",
    "title_en": "Goals & Personal Development",
    "risk_level": "L2",
    "fields": [
      {
        "key": "short_term_goals",
        "label": "เป้าหมายระยะสั้น",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "medium_term_goals",
        "label": "เป้าหมายระยะกลาง",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "long_term_goals",
        "label": "เป้าหมายระยะยาว",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "education_goals",
        "label": "เป้าหมายด้านการศึกษา",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "career_goals_plan",
        "label": "เป้าหมายด้านอาชีพ",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "health_goals",
        "label": "เป้าหมายด้านสุขภาพ",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "financial_goals_plan",
        "label": "เป้าหมายด้านการเงิน",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "learning_interests",
        "label": "สิ่งที่ต้องการเรียนรู้",
        "type": "tags",
        "risk_level": "L2"
      },
      {
        "key": "skills_to_develop",
        "label": "ทักษะที่ต้องการพัฒนา",
        "type": "tags",
        "risk_level": "L2"
      },
      {
        "key": "achievements_to_complete",
        "label": "สิ่งที่อยากทำให้สำเร็จ",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "goal_deadline",
        "label": "กำหนดเวลาของเป้าหมาย",
        "type": "date",
        "risk_level": "L2"
      },
      {
        "key": "goal_status",
        "label": "สถานะของเป้าหมาย",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "ยังไม่เริ่ม",
          "กำลังดำเนินการ",
          "สำเร็จแล้ว",
          "พักไว้",
          "ยกเลิก"
        ]
      }
    ]
  },
  {
    "key": "residence",
    "title": "ข้อมูลที่อยู่อาศัยและทรัพย์สิน",
    "title_en": "Residence & Assets",
    "risk_level": "L3",
    "fields": [
      {
        "key": "residence_type",
        "label": "ลักษณะที่อยู่อาศัย",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "บ้านเดี่ยว",
          "ทาวน์เฮาส์",
          "คอนโดมิเนียม",
          "อพาร์ตเมนต์",
          "หอพัก",
          "บ้านแฝด",
          "อื่น ๆ"
        ]
      },
      {
        "key": "residence_status",
        "label": "สถานะที่อยู่อาศัย",
        "type": "radio",
        "risk_level": "L3",
        "options": [
          "เป็นเจ้าของ",
          "เช่า",
          "อาศัยกับครอบครัว",
          "อาศัยฟรี",
          "อื่น ๆ"
        ]
      },
      {
        "key": "residents_count",
        "label": "จำนวนผู้อยู่อาศัย",
        "type": "number",
        "risk_level": "L3"
      },
      {
        "key": "residence_province",
        "label": "จังหวัดที่พักอาศัย",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "กรุงเทพมหานคร",
          "กระบี่",
          "กาญจนบุรี",
          "กาฬสินธุ์",
          "กำแพงเพชร",
          "ขอนแก่น",
          "จันทบุรี",
          "ฉะเชิงเทรา",
          "ชลบุรี",
          "ชัยนาท",
          "ชัยภูมิ",
          "ชุมพร",
          "เชียงราย",
          "เชียงใหม่",
          "ตรัง",
          "ตราด",
          "ตาก",
          "นครนายก",
          "นครปฐม",
          "นครพนม",
          "นครราชสีมา",
          "นครศรีธรรมราช",
          "นครสวรรค์",
          "นนทบุรี",
          "นราธิวาส",
          "น่าน",
          "บึงกาฬ",
          "บุรีรัมย์",
          "ปทุมธานี",
          "ประจวบคีรีขันธ์",
          "ปราจีนบุรี",
          "ปัตตานี",
          "พระนครศรีอยุธยา",
          "พะเยา",
          "พังงา",
          "พัทลุง",
          "พิจิตร",
          "พิษณุโลก",
          "เพชรบุรี",
          "เพชรบูรณ์",
          "แพร่",
          "ภูเก็ต",
          "มหาสารคาม",
          "มุกดาหาร",
          "แม่ฮ่องสอน",
          "ยโสธร",
          "ยะลา",
          "ร้อยเอ็ด",
          "ระนอง",
          "ระยอง",
          "ราชบุรี",
          "ลพบุรี",
          "ลำปาง",
          "ลำพูน",
          "เลย",
          "ศรีสะเกษ",
          "สกลนคร",
          "สงขลา",
          "สตูล",
          "สมุทรปราการ",
          "สมุทรสงคราม",
          "สมุทรสาคร",
          "สระแก้ว",
          "สระบุรี",
          "สิงห์บุรี",
          "สุโขทัย",
          "สุพรรณบุรี",
          "สุราษฎร์ธานี",
          "สุรินทร์",
          "หนองคาย",
          "หนองบัวลำภู",
          "อ่างทอง",
          "อำนาจเจริญ",
          "อุดรธานี",
          "อุตรดิตถ์",
          "อุทัยธานี",
          "อุบลราชธานี"
        ]
      },
      {
        "key": "house_type",
        "label": "ประเภทบ้าน",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "บ้านเดี่ยว",
          "บ้านแฝด",
          "ทาวน์เฮาส์",
          "คอนโดมิเนียม",
          "อพาร์ตเมนต์",
          "หอพัก",
          "อื่น ๆ"
        ]
      },
      {
        "key": "vehicles",
        "label": "ยานพาหนะที่มี",
        "type": "checkbox",
        "risk_level": "L3",
        "options": [
          "รถยนต์",
          "รถจักรยานยนต์",
          "จักรยาน",
          "รถยนต์ไฟฟ้า",
          "อื่น ๆ"
        ]
      },
      {
        "key": "vehicle_models",
        "label": "รุ่นยานพาหนะ",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "pets_count",
        "label": "จำนวนสัตว์เลี้ยง",
        "type": "number",
        "risk_level": "L3"
      },
      {
        "key": "assets",
        "label": "ทรัพย์สินที่ต้องการบันทึก",
        "type": "repeater",
        "risk_level": "L3"
      },
      {
        "key": "insured_assets",
        "label": "ทรัพย์สินที่ต้องการทำประกัน",
        "type": "repeater",
        "risk_level": "L3"
      }
    ]
  },
  {
    "key": "travel",
    "title": "ข้อมูลการเดินทาง",
    "title_en": "Travel Information",
    "risk_level": "L3",
    "fields": [
      {
        "key": "visited_countries",
        "label": "ประเทศที่เคยเดินทางไป",
        "type": "multi",
        "risk_level": "L3",
        "options": [
          "ไทย",
          "มาเลเซีย",
          "สิงคโปร์",
          "อินโดนีเซีย",
          "เวียดนาม",
          "ฟิลิปปินส์",
          "บรูไน",
          "กัมพูชา",
          "ลาว",
          "เมียนมา",
          "จีน",
          "ญี่ปุ่น",
          "เกาหลีใต้",
          "อินเดีย",
          "บังกลาเทศ",
          "ศรีลังกา",
          "เนปาล",
          "ออสเตรเลีย",
          "นิวซีแลนด์",
          "สหรัฐอเมริกา",
          "แคนาดา",
          "เม็กซิโก",
          "บราซิล",
          "สหราชอาณาจักร",
          "ไอร์แลนด์",
          "ฝรั่งเศส",
          "เยอรมนี",
          "อิตาลี",
          "สเปน",
          "โปรตุเกส",
          "เนเธอร์แลนด์",
          "เบลเยียม",
          "สวิตเซอร์แลนด์",
          "ออสเตรีย",
          "สวีเดน",
          "นอร์เวย์",
          "เดนมาร์ก",
          "ฟินแลนด์",
          "โปแลนด์",
          "กรีซ",
          "ตุรกี",
          "สหรัฐอาหรับเอมิเรตส์",
          "ซาอุดีอาระเบีย",
          "แอฟริกาใต้",
          "อียิปต์",
          "อื่น ๆ"
        ]
      },
      {
        "key": "visited_provinces",
        "label": "จังหวัดที่เคยเดินทางไป",
        "type": "multi",
        "risk_level": "L3",
        "options": [
          "กรุงเทพมหานคร",
          "กระบี่",
          "กาญจนบุรี",
          "กาฬสินธุ์",
          "กำแพงเพชร",
          "ขอนแก่น",
          "จันทบุรี",
          "ฉะเชิงเทรา",
          "ชลบุรี",
          "ชัยนาท",
          "ชัยภูมิ",
          "ชุมพร",
          "เชียงราย",
          "เชียงใหม่",
          "ตรัง",
          "ตราด",
          "ตาก",
          "นครนายก",
          "นครปฐม",
          "นครพนม",
          "นครราชสีมา",
          "นครศรีธรรมราช",
          "นครสวรรค์",
          "นนทบุรี",
          "นราธิวาส",
          "น่าน",
          "บึงกาฬ",
          "บุรีรัมย์",
          "ปทุมธานี",
          "ประจวบคีรีขันธ์",
          "ปราจีนบุรี",
          "ปัตตานี",
          "พระนครศรีอยุธยา",
          "พะเยา",
          "พังงา",
          "พัทลุง",
          "พิจิตร",
          "พิษณุโลก",
          "เพชรบุรี",
          "เพชรบูรณ์",
          "แพร่",
          "ภูเก็ต",
          "มหาสารคาม",
          "มุกดาหาร",
          "แม่ฮ่องสอน",
          "ยโสธร",
          "ยะลา",
          "ร้อยเอ็ด",
          "ระนอง",
          "ระยอง",
          "ราชบุรี",
          "ลพบุรี",
          "ลำปาง",
          "ลำพูน",
          "เลย",
          "ศรีสะเกษ",
          "สกลนคร",
          "สงขลา",
          "สตูล",
          "สมุทรปราการ",
          "สมุทรสงคราม",
          "สมุทรสาคร",
          "สระแก้ว",
          "สระบุรี",
          "สิงห์บุรี",
          "สุโขทัย",
          "สุพรรณบุรี",
          "สุราษฎร์ธานี",
          "สุรินทร์",
          "หนองคาย",
          "หนองบัวลำภู",
          "อ่างทอง",
          "อำนาจเจริญ",
          "อุดรธานี",
          "อุตรดิตถ์",
          "อุทัยธานี",
          "อุบลราชธานี"
        ]
      },
      {
        "key": "wish_countries",
        "label": "ประเทศที่อยากไป",
        "type": "multi",
        "risk_level": "L3",
        "options": [
          "ไทย",
          "มาเลเซีย",
          "สิงคโปร์",
          "อินโดนีเซีย",
          "เวียดนาม",
          "ฟิลิปปินส์",
          "บรูไน",
          "กัมพูชา",
          "ลาว",
          "เมียนมา",
          "จีน",
          "ญี่ปุ่น",
          "เกาหลีใต้",
          "อินเดีย",
          "บังกลาเทศ",
          "ศรีลังกา",
          "เนปาล",
          "ออสเตรเลีย",
          "นิวซีแลนด์",
          "สหรัฐอเมริกา",
          "แคนาดา",
          "เม็กซิโก",
          "บราซิล",
          "สหราชอาณาจักร",
          "ไอร์แลนด์",
          "ฝรั่งเศส",
          "เยอรมนี",
          "อิตาลี",
          "สเปน",
          "โปรตุเกส",
          "เนเธอร์แลนด์",
          "เบลเยียม",
          "สวิตเซอร์แลนด์",
          "ออสเตรีย",
          "สวีเดน",
          "นอร์เวย์",
          "เดนมาร์ก",
          "ฟินแลนด์",
          "โปแลนด์",
          "กรีซ",
          "ตุรกี",
          "สหรัฐอาหรับเอมิเรตส์",
          "ซาอุดีอาระเบีย",
          "แอฟริกาใต้",
          "อียิปต์",
          "อื่น ๆ"
        ]
      },
      {
        "key": "favorite_destinations",
        "label": "สถานที่ท่องเที่ยวที่ชอบ",
        "type": "tags",
        "risk_level": "L3"
      },
      {
        "key": "travel_styles",
        "label": "รูปแบบการท่องเที่ยว",
        "type": "checkbox",
        "risk_level": "L3",
        "options": [
          "พักผ่อน",
          "ผจญภัย",
          "ธรรมชาติ",
          "วัฒนธรรม",
          "ธุรกิจ",
          "ท่องเที่ยวเชิงอาหาร",
          "อื่น ๆ"
        ]
      },
      {
        "key": "travel_vehicles",
        "label": "พาหนะที่ใช้เดินทาง",
        "type": "checkbox",
        "risk_level": "L3",
        "options": [
          "เครื่องบิน",
          "รถยนต์",
          "รถไฟ",
          "รถโดยสาร",
          "เรือ",
          "รถจักรยานยนต์",
          "อื่น ๆ"
        ]
      },
      {
        "key": "passport_number",
        "label": "หมายเลขหนังสือเดินทาง",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "passport_expiry",
        "label": "วันหมดอายุหนังสือเดินทาง",
        "type": "date",
        "risk_level": "L3"
      },
      {
        "key": "travel_history",
        "label": "ประวัติการเดินทาง",
        "type": "repeater",
        "risk_level": "L3"
      },
      {
        "key": "travel_companions",
        "label": "ผู้ร่วมเดินทางประจำ",
        "type": "text",
        "risk_level": "L3"
      }
    ]
  },
  {
    "key": "digital_profile",
    "title": "ข้อมูลดิจิทัลและเทคโนโลยี",
    "title_en": "Digital Profile",
    "risk_level": "L3",
    "fields": [
      {
        "key": "operating_systems",
        "label": "ระบบปฏิบัติการที่ใช้",
        "type": "checkbox",
        "risk_level": "L3",
        "options": [
          "Windows",
          "macOS",
          "Linux",
          "Android",
          "iOS",
          "อื่น ๆ"
        ]
      },
      {
        "key": "devices",
        "label": "อุปกรณ์ที่ใช้งาน",
        "type": "checkbox",
        "risk_level": "L3",
        "options": [
          "สมาร์ตโฟน",
          "แท็บเล็ต",
          "คอมพิวเตอร์",
          "สมาร์ตวอทช์",
          "อุปกรณ์ IoT",
          "อื่น ๆ"
        ]
      },
      {
        "key": "phone_model",
        "label": "รุ่นโทรศัพท์",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "computer_brand",
        "label": "แบรนด์คอมพิวเตอร์",
        "type": "text",
        "risk_level": "L3"
      },
      {
        "key": "platforms",
        "label": "แพลตฟอร์มที่ใช้งาน",
        "type": "checkbox",
        "risk_level": "L3",
        "options": [
          "Facebook",
          "Instagram",
          "TikTok",
          "LINE",
          "YouTube",
          "X",
          "LinkedIn",
          "อื่น ๆ"
        ]
      },
      {
        "key": "technology_proficiency",
        "label": "ความถนัดด้านเทคโนโลยี",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "พื้นฐาน",
          "ปานกลาง",
          "ดี",
          "ดีมาก",
          "ผู้เชี่ยวชาญ"
        ]
      },
      {
        "key": "technology_interests",
        "label": "ความสนใจด้านเทคโนโลยี",
        "type": "tags",
        "risk_level": "L3"
      },
      {
        "key": "frequently_used_websites",
        "label": "เว็บไซต์ที่ใช้งานบ่อย",
        "type": "repeater",
        "risk_level": "L3"
      },
      {
        "key": "social_channels",
        "label": "ช่องทางโซเชียลมีเดีย",
        "type": "repeater",
        "risk_level": "L3"
      },
      {
        "key": "internet_usage",
        "label": "รูปแบบการใช้อินเทอร์เน็ต",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "ทั่วไป",
          "ทำงาน",
          "เรียน",
          "ความบันเทิง",
          "ซื้อขายออนไลน์",
          "อื่น ๆ"
        ]
      }
    ]
  },
  {
    "key": "legal",
    "title": "ข้อมูลกฎหมายและเอกสารส่วนตัว",
    "title_en": "Legal & Documents",
    "risk_level": "L4",
    "fields": [
      {
        "key": "identity_document_types",
        "label": "ประเภทเอกสารประจำตัว",
        "type": "checkbox",
        "risk_level": "L4",
        "options": [
          "บัตรประชาชน",
          "หนังสือเดินทาง",
          "ใบขับขี่",
          "เอกสารอื่น ๆ"
        ]
      },
      {
        "key": "national_id_document",
        "label": "บัตรประชาชน",
        "type": "file",
        "risk_level": "L4"
      },
      {
        "key": "passport_document",
        "label": "หนังสือเดินทาง",
        "type": "file",
        "risk_level": "L4"
      },
      {
        "key": "driving_license",
        "label": "ใบขับขี่",
        "type": "file",
        "risk_level": "L4"
      },
      {
        "key": "house_registration",
        "label": "เอกสารทะเบียนบ้าน",
        "type": "file",
        "risk_level": "L4"
      },
      {
        "key": "education_documents",
        "label": "เอกสารรับรองการศึกษา",
        "type": "file",
        "risk_level": "L4"
      },
      {
        "key": "employment_documents",
        "label": "เอกสารการทำงาน",
        "type": "file",
        "risk_level": "L4"
      },
      {
        "key": "insurance_documents",
        "label": "เอกสารประกัน",
        "type": "file",
        "risk_level": "L4"
      },
      {
        "key": "document_expiry",
        "label": "วันหมดอายุเอกสาร",
        "type": "date",
        "risk_level": "L4"
      },
      {
        "key": "document_notes",
        "label": "หมายเหตุเกี่ยวกับเอกสาร",
        "type": "textarea",
        "risk_level": "L4"
      }
    ]
  },
  {
    "key": "accessibility",
    "title": "ข้อมูลความต้องการพิเศษและการเข้าถึง",
    "title_en": "Accessibility & Special Needs",
    "risk_level": "L4",
    "fields": [
      {
        "key": "accessibility_needs",
        "label": "ความต้องการด้านการเข้าถึง",
        "type": "checkbox",
        "risk_level": "L4",
        "options": [
          "การมองเห็น",
          "การได้ยิน",
          "การเคลื่อนไหว",
          "การเรียนรู้",
          "อื่น ๆ"
        ]
      },
      {
        "key": "visual_impairment",
        "label": "ความบกพร่องทางการมองเห็น",
        "type": "textarea_decline",
        "risk_level": "L4"
      },
      {
        "key": "hearing_impairment",
        "label": "ความบกพร่องทางการได้ยิน",
        "type": "textarea_decline",
        "risk_level": "L4"
      },
      {
        "key": "mobility_limitations",
        "label": "ข้อจำกัดในการเคลื่อนไหว",
        "type": "textarea_decline",
        "risk_level": "L4"
      },
      {
        "key": "assistive_devices",
        "label": "อุปกรณ์ช่วยเหลือที่ใช้",
        "type": "textarea",
        "risk_level": "L4"
      },
      {
        "key": "preferred_font",
        "label": "รูปแบบตัวอักษรที่ต้องการ",
        "type": "dropdown",
        "risk_level": "L4",
        "options": [
          "ขนาดปกติ",
          "ขนาดใหญ่",
          "ขนาดใหญ่มาก",
          "ฟอนต์อ่านง่าย"
        ]
      },
      {
        "key": "website_language",
        "label": "ภาษาที่ต้องการใช้งานเว็บไซต์",
        "type": "dropdown",
        "risk_level": "L4",
        "options": [
          "ไทย",
          "English"
        ]
      },
      {
        "key": "display_preferences",
        "label": "การตั้งค่าการแสดงผล",
        "type": "checkbox",
        "risk_level": "L4",
        "options": [
          "ตัวอักษรใหญ่",
          "ความคมชัดสูง",
          "ลดภาพเคลื่อนไหว",
          "โหมดอ่านง่าย",
          "อื่น ๆ"
        ]
      }
    ]
  },
  {
    "key": "personality",
    "title": "ข้อมูลบุคลิกภาพและความชอบส่วนตัว",
    "title_en": "Personality & Preferences",
    "risk_level": "L2",
    "fields": [
      {
        "key": "overall_personality",
        "label": "ลักษณะนิสัยโดยรวม",
        "type": "checkbox",
        "risk_level": "L2",
        "options": [
          "เป็นมิตร",
          "ชอบเข้าสังคม",
          "รอบคอบ",
          "สร้างสรรค์",
          "เป็นผู้นำ",
          "รักความสงบ",
          "ชอบช่วยเหลือผู้อื่น",
          "อื่น ๆ"
        ]
      },
      {
        "key": "personal_strengths",
        "label": "จุดแข็งของตัวเอง",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "development_areas",
        "label": "จุดที่ต้องการพัฒนา",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "preferred_work_style",
        "label": "รูปแบบการทำงานที่ชอบ",
        "type": "radio",
        "risk_level": "L2",
        "options": [
          "ทำงานเดี่ยว",
          "ทำงานเป็นทีม",
          "ทำงานแบบผสม",
          "ยืดหยุ่น"
        ]
      },
      {
        "key": "preferred_learning_style",
        "label": "รูปแบบการเรียนรู้ที่ชอบ",
        "type": "radio",
        "risk_level": "L2",
        "options": [
          "อ่าน",
          "ฟัง",
          "ลงมือปฏิบัติ",
          "ดูวิดีโอ",
          "สังเกตตัวอย่าง",
          "ผสมผสาน"
        ]
      },
      {
        "key": "solo_or_team",
        "label": "การทำงานคนเดียวหรือเป็นทีม",
        "type": "radio",
        "risk_level": "L2",
        "options": [
          "ทำงานคนเดียว",
          "ทำงานเป็นทีม",
          "ขึ้นอยู่กับลักษณะงาน"
        ]
      },
      {
        "key": "preferred_environment",
        "label": "สภาพแวดล้อมที่ชอบ",
        "type": "checkbox",
        "risk_level": "L2",
        "options": [
          "เงียบสงบ",
          "เปิดโล่ง",
          "ทำงานร่วมกัน",
          "ทำงานที่บ้าน",
          "พื้นที่ส่วนตัว",
          "อื่น ๆ"
        ]
      },
      {
        "key": "favorite_color",
        "label": "สีที่ชอบ",
        "type": "color",
        "risk_level": "L2"
      },
      {
        "key": "clothing_style",
        "label": "สไตล์การแต่งตัว",
        "type": "checkbox",
        "risk_level": "L2",
        "options": [
          "ลำลอง",
          "ทางการ",
          "สปอร์ต",
          "มินิมอล",
          "แฟชั่น",
          "อื่น ๆ"
        ]
      },
      {
        "key": "communication_preference",
        "label": "รูปแบบการสื่อสารที่ชอบ",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "ข้อความ",
          "โทรศัพท์",
          "ประชุมออนไลน์",
          "พบปะโดยตรง"
        ]
      },
      {
        "key": "motto",
        "label": "คติประจำใจ",
        "type": "text",
        "risk_level": "L2"
      },
      {
        "key": "personal_values",
        "label": "ค่านิยมส่วนตัว",
        "type": "textarea",
        "risk_level": "L2"
      }
    ]
  },
  {
    "key": "activities",
    "title": "ข้อมูลกิจกรรมและประสบการณ์",
    "title_en": "Activities & Experiences",
    "risk_level": "L2",
    "fields": [
      {
        "key": "participated_activities",
        "label": "กิจกรรมที่เคยเข้าร่วม",
        "type": "repeater",
        "risk_level": "L2"
      },
      {
        "key": "volunteer_experience",
        "label": "ประสบการณ์จิตอาสา",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "leadership_experience",
        "label": "ประสบการณ์เป็นผู้นำ",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "team_experience",
        "label": "ประสบการณ์ทำงานเป็นทีม",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "competitions",
        "label": "การแข่งขันที่เคยเข้าร่วม",
        "type": "repeater",
        "risk_level": "L2"
      },
      {
        "key": "awards",
        "label": "รางวัลที่เคยได้รับ",
        "type": "repeater",
        "risk_level": "L2"
      },
      {
        "key": "proud_works",
        "label": "ผลงานที่ภาคภูมิใจ",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "social_activities",
        "label": "กิจกรรมทางสังคม",
        "type": "repeater",
        "risk_level": "L2"
      },
      {
        "key": "life_experiences",
        "label": "ประสบการณ์สำคัญในชีวิต",
        "type": "textarea",
        "risk_level": "L2"
      },
      {
        "key": "activity_photos",
        "label": "ภาพกิจกรรม",
        "type": "file",
        "risk_level": "L2"
      }
    ]
  },
  {
    "key": "relationships",
    "title": "ข้อมูลความสัมพันธ์และเครือข่ายทางสังคม",
    "title_en": "Social & Relationships",
    "risk_level": "L3",
    "fields": [
      {
        "key": "relationship_status",
        "label": "สถานะความสัมพันธ์",
        "type": "dropdown",
        "risk_level": "L3",
        "options": [
          "โสด",
          "กำลังคบหา",
          "สมรส",
          "แยกกันอยู่",
          "หย่าร้าง",
          "หม้าย",
          "ไม่ประสงค์ระบุ"
        ]
      },
      {
        "key": "important_people",
        "label": "บุคคลสำคัญในชีวิต",
        "type": "textarea",
        "risk_level": "L3"
      },
      {
        "key": "communities",
        "label": "กลุ่มหรือชุมชนที่เข้าร่วม",
        "type": "repeater",
        "risk_level": "L3"
      },
      {
        "key": "member_organizations",
        "label": "องค์กรที่เป็นสมาชิก",
        "type": "repeater",
        "risk_level": "L3"
      },
      {
        "key": "professional_network",
        "label": "เครือข่ายทางวิชาชีพ",
        "type": "repeater",
        "risk_level": "L3"
      },
      {
        "key": "social_activities_interests",
        "label": "กิจกรรมทางสังคมที่สนใจ",
        "type": "checkbox",
        "risk_level": "L3",
        "options": [
          "จิตอาสา",
          "กิจกรรมชุมชน",
          "กิจกรรมวิชาชีพ",
          "กิจกรรมสาธารณะ",
          "กิจกรรมเพื่อสิ่งแวดล้อม",
          "อื่น ๆ"
        ]
      },
      {
        "key": "social_contact_channels",
        "label": "ช่องทางการติดต่อทางสังคม",
        "type": "url",
        "risk_level": "L3"
      }
    ]
  },
  {
    "key": "account",
    "title": "ข้อมูลบัญชีและความเป็นส่วนตัว",
    "title_en": "Account & Privacy",
    "risk_level": "L2",
    "fields": [
      {
        "key": "username",
        "label": "ชื่อผู้ใช้งาน",
        "type": "readonly",
        "risk_level": "L2"
      },
      {
        "key": "login_email",
        "label": "อีเมลสำหรับเข้าสู่ระบบ",
        "type": "readonly",
        "risk_level": "L2"
      },
      {
        "key": "password",
        "label": "รหัสผ่าน",
        "type": "password",
        "risk_level": "L2"
      },
      {
        "key": "mfa_setting",
        "label": "การยืนยันตัวตน",
        "type": "auth",
        "risk_level": "L2"
      },
      {
        "key": "notifications",
        "label": "การแจ้งเตือน",
        "type": "toggle",
        "risk_level": "L2"
      },
      {
        "key": "site_language_setting",
        "label": "ภาษาของเว็บไซต์",
        "type": "dropdown",
        "risk_level": "L2",
        "options": [
          "ไทย",
          "English"
        ]
      },
      {
        "key": "theme",
        "label": "ธีมเว็บไซต์",
        "type": "radio",
        "risk_level": "L2",
        "options": [
          "สว่าง",
          "มืด",
          "ตามระบบ"
        ]
      },
      {
        "key": "profile_visibility",
        "label": "การแสดงโปรไฟล์",
        "type": "radio",
        "risk_level": "L2",
        "options": [
          "ส่วนตัว",
          "แสดงเฉพาะที่อนุญาต",
          "สาธารณะ"
        ]
      },
      {
        "key": "data_usage_consent",
        "label": "การอนุญาตให้ใช้ข้อมูล",
        "type": "checkbox",
        "risk_level": "L2",
        "options": [
          "อนุญาตให้ใช้ข้อมูลตามคำขอและวัตถุประสงค์ที่ยืนยันแล้ว"
        ]
      },
      {
        "key": "news_consent",
        "label": "การอนุญาตรับข่าวสาร",
        "type": "checkbox",
        "risk_level": "L2",
        "options": [
          "อนุญาตรับข่าวสารจาก IDCHOICE"
        ]
      },
      {
        "key": "download_data",
        "label": "การดาวน์โหลดข้อมูลส่วนตัว",
        "type": "action",
        "risk_level": "L2"
      },
      {
        "key": "delete_account",
        "label": "การลบบัญชี",
        "type": "action",
        "risk_level": "L2"
      },
      {
        "key": "device_management",
        "label": "การจัดการอุปกรณ์ที่เข้าสู่ระบบ",
        "type": "device",
        "risk_level": "L2"
      }
    ]
  }
];
const CLASSIFICATION = { L1: "basic", L2: "personal", L3: "sensitive", L4: "restricted" };

export const PROFILE_CATEGORIES = RAW.map((category, categoryIndex) => ({
  id: category.key,
  labelTh: category.title,
  labelEn: category.title_en,
  sortOrder: categoryIndex + 1,
  fields: category.fields.map((field, fieldIndex) => ({
    id: `${category.key}.${field.key}`,
    key: field.key,
    categoryId: category.key,
    labelTh: field.label,
    labelEn: field.label,
    inputType: field.type,
    riskLevel: field.risk_level,
    classification: category.key === "account" ? "account_internal" : (CLASSIFICATION[field.risk_level] || "personal"),
    options: field.options || [],
    sortOrder: fieldIndex + 1,
    partnerShareable: false,
    explicitConsentRequired: true,
    storagePolicy: field.type === "password" ? "write_only_action" : ["readonly","auto","auth","device","action","toggle"].includes(field.type) ? "system_control" : "profile_value"
  }))
}));

export const PROFILE_FIELD_COUNT = PROFILE_CATEGORIES.reduce(
  (total, category) => total + category.fields.length, 0
);

export function getProfileField(fieldKey, categoryId) {
  for (const category of PROFILE_CATEGORIES) {
    if (categoryId && category.id !== categoryId) continue;
    const field = category.fields.find((candidate) => candidate.key === fieldKey || candidate.id === fieldKey);
    if (field) return field;
  }
  return null;
}

export function getProfileProgress(values = {}) {
  const fields = PROFILE_CATEGORIES.flatMap((category) => category.fields)
    .filter((field) => !["system_control","write_only_action"].includes(field.storagePolicy)
      && !["image","file","auto","readonly","auth","device","action","toggle"].includes(field.inputType));
  const completed = fields.filter((field) => {
    const value = values[field.id] ?? values[field.categoryId + "." + field.key] ?? values[field.key];
    return value !== undefined && value !== null && value !== "";
  }).length;
  return {
    completed,
    total: fields.length,
    remaining: fields.length - completed,
    percentage: fields.length === 0 ? 0 : Math.round((completed / fields.length) * 100)
  };
}
