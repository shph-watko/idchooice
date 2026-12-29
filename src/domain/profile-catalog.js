// Generated from the IDCHOICE profile specification.
// Passwords and authentication secrets are deliberately not profile fields.
const RAW = [
  {
    "id": "personal",
    "th": "ข้อมูลส่วนบุคคล",
    "en": "Personal Information",
    "fields": [
      {
        "id": "profile_photo",
        "label": "รูปโปรไฟล์",
        "inputType": "image",
        "classification": "personal"
      },
      {
        "id": "prefix",
        "label": "คำนำหน้า",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "first_name",
        "label": "ชื่อจริง",
        "inputType": "text",
        "classification": "basic"
      },
      {
        "id": "last_name",
        "label": "นามสกุล",
        "inputType": "text",
        "classification": "basic"
      },
      {
        "id": "nickname",
        "label": "ชื่อเล่น",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "preferred_name",
        "label": "ชื่อที่ต้องการให้เรียก",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "birth_date",
        "label": "วันเดือนปีเกิด",
        "inputType": "date",
        "classification": "sensitive"
      },
      {
        "id": "age",
        "label": "อายุ",
        "inputType": "computed",
        "classification": "personal"
      },
      {
        "id": "gender",
        "label": "เพศ",
        "inputType": "dropdown",
        "classification": "sensitive"
      },
      {
        "id": "pronouns",
        "label": "สรรพนาม",
        "inputType": "dropdown_or_text",
        "classification": "personal"
      },
      {
        "id": "nationality",
        "label": "สัญชาติ",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "ethnicity",
        "label": "เชื้อชาติ",
        "inputType": "dropdown_or_text",
        "classification": "special_category"
      },
      {
        "id": "religion",
        "label": "ศาสนา",
        "inputType": "dropdown_optional",
        "classification": "special_category"
      },
      {
        "id": "marital_status",
        "label": "สถานภาพสมรส",
        "inputType": "radio",
        "classification": "sensitive"
      },
      {
        "id": "languages_spoken",
        "label": "ภาษาที่ใช้",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "introduction",
        "label": "คำแนะนำตัว",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "personality_traits",
        "label": "ลักษณะนิสัย",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "likes",
        "label": "สิ่งที่ชอบ",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "dislikes",
        "label": "สิ่งที่ไม่ชอบ",
        "inputType": "tag",
        "classification": "personal"
      }
    ],
    "sortOrder": 1
  },
  {
    "id": "contact",
    "th": "ข้อมูลการติดต่อ",
    "en": "Contact Information",
    "fields": [
      {
        "id": "email",
        "label": "อีเมล",
        "inputType": "email",
        "classification": "basic"
      },
      {
        "id": "phone",
        "label": "เบอร์โทรศัพท์",
        "inputType": "phone",
        "classification": "sensitive"
      },
      {
        "id": "secondary_phone",
        "label": "เบอร์โทรศัพท์สำรอง",
        "inputType": "phone",
        "classification": "sensitive"
      },
      {
        "id": "line_id",
        "label": "LINE ID",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "facebook_url",
        "label": "Facebook",
        "inputType": "url",
        "classification": "personal"
      },
      {
        "id": "instagram_url",
        "label": "Instagram",
        "inputType": "url",
        "classification": "personal"
      },
      {
        "id": "tiktok_url",
        "label": "TikTok",
        "inputType": "url",
        "classification": "personal"
      },
      {
        "id": "personal_website",
        "label": "เว็บไซต์ส่วนตัว",
        "inputType": "url",
        "classification": "personal"
      },
      {
        "id": "current_address",
        "label": "ที่อยู่ปัจจุบัน",
        "inputType": "textarea",
        "classification": "sensitive"
      },
      {
        "id": "province",
        "label": "จังหวัด",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "district",
        "label": "อำเภอ",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "subdistrict",
        "label": "ตำบล",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "postal_code",
        "label": "รหัสไปรษณีย์",
        "inputType": "number",
        "classification": "personal"
      },
      {
        "id": "country",
        "label": "ประเทศ",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "preferred_contact_method",
        "label": "ช่องทางติดต่อที่สะดวก",
        "inputType": "radio",
        "classification": "personal"
      }
    ],
    "sortOrder": 2
  },
  {
    "id": "family",
    "th": "ข้อมูลครอบครัว",
    "en": "Family Information",
    "fields": [
      {
        "id": "family_status",
        "label": "สถานภาพครอบครัว",
        "inputType": "dropdown",
        "classification": "sensitive"
      },
      {
        "id": "family_member_count",
        "label": "จำนวนสมาชิกในครอบครัว",
        "inputType": "number",
        "classification": "sensitive"
      },
      {
        "id": "father_name",
        "label": "ชื่อบิดา",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "father_occupation",
        "label": "อาชีพบิดา",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "mother_name",
        "label": "ชื่อมารดา",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "mother_occupation",
        "label": "อาชีพมารดา",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "sibling_count",
        "label": "จำนวนพี่น้อง",
        "inputType": "number",
        "classification": "sensitive"
      },
      {
        "id": "birth_order",
        "label": "ลำดับการเป็นบุตร",
        "inputType": "number",
        "classification": "sensitive"
      },
      {
        "id": "spouse_information",
        "label": "ข้อมูลคู่สมรส",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "child_count",
        "label": "จำนวนบุตร",
        "inputType": "number",
        "classification": "sensitive"
      },
      {
        "id": "cohabitants",
        "label": "บุคคลที่อาศัยอยู่ด้วย",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "emergency_contact",
        "label": "ผู้ติดต่อฉุกเฉิน",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "emergency_phone",
        "label": "เบอร์โทรศัพท์ผู้ติดต่อฉุกเฉิน",
        "inputType": "phone",
        "classification": "sensitive"
      },
      {
        "id": "emergency_relationship",
        "label": "ความสัมพันธ์กับผู้ติดต่อฉุกเฉิน",
        "inputType": "dropdown",
        "classification": "sensitive"
      }
    ],
    "sortOrder": 3
  },
  {
    "id": "health",
    "th": "ข้อมูลสุขภาพและการแพทย์",
    "en": "Health & Medical Information",
    "fields": [
      {
        "id": "blood_type",
        "label": "กรุ๊ปเลือด",
        "inputType": "dropdown",
        "classification": "restricted"
      },
      {
        "id": "height_cm",
        "label": "ส่วนสูง (cm)",
        "inputType": "number",
        "classification": "sensitive"
      },
      {
        "id": "weight_kg",
        "label": "น้ำหนัก (kg)",
        "inputType": "number",
        "classification": "sensitive"
      },
      {
        "id": "chronic_conditions",
        "label": "โรคประจำตัว",
        "inputType": "textarea",
        "classification": "restricted"
      },
      {
        "id": "illness_history",
        "label": "ประวัติการเจ็บป่วย",
        "inputType": "textarea",
        "classification": "restricted"
      },
      {
        "id": "surgery_history",
        "label": "ประวัติการผ่าตัด",
        "inputType": "textarea",
        "classification": "restricted"
      },
      {
        "id": "drug_allergies",
        "label": "ประวัติการแพ้ยา",
        "inputType": "textarea",
        "classification": "restricted"
      },
      {
        "id": "food_allergies",
        "label": "ประวัติการแพ้อาหาร",
        "inputType": "textarea",
        "classification": "restricted"
      },
      {
        "id": "current_medications",
        "label": "ยาที่กำลังรับประทาน",
        "inputType": "repeater",
        "classification": "restricted"
      },
      {
        "id": "vaccination_history",
        "label": "ประวัติการฉีดวัคซีน",
        "inputType": "repeater",
        "classification": "restricted"
      },
      {
        "id": "treatment_history",
        "label": "ประวัติการรักษา",
        "inputType": "textarea",
        "classification": "restricted"
      },
      {
        "id": "hospital",
        "label": "โรงพยาบาลที่ใช้บริการ",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "personal_physician",
        "label": "แพทย์ประจำตัว",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "healthcare_entitlement",
        "label": "สิทธิการรักษา",
        "inputType": "dropdown",
        "classification": "restricted"
      },
      {
        "id": "health_insurance",
        "label": "ประกันสุขภาพ",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "exercise_frequency",
        "label": "การออกกำลังกาย",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "average_sleep_hours",
        "label": "ชั่วโมงการนอนเฉลี่ย",
        "inputType": "number",
        "classification": "sensitive"
      },
      {
        "id": "dietary_habits",
        "label": "พฤติกรรมการรับประทานอาหาร",
        "inputType": "checkbox",
        "classification": "sensitive"
      },
      {
        "id": "health_restrictions",
        "label": "ข้อจำกัดด้านสุขภาพ",
        "inputType": "textarea",
        "classification": "restricted"
      },
      {
        "id": "mental_health_notes",
        "label": "ข้อมูลสุขภาพจิตที่ต้องการบันทึก",
        "inputType": "textarea",
        "classification": "restricted"
      }
    ],
    "sortOrder": 4
  },
  {
    "id": "education",
    "th": "ข้อมูลการศึกษา",
    "en": "Education Information",
    "fields": [
      {
        "id": "highest_education",
        "label": "ระดับการศึกษาสูงสุด",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "institution_name",
        "label": "ชื่อสถานศึกษา",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "faculty",
        "label": "คณะ",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "major_field",
        "label": "สาขาวิชา",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "major_subject",
        "label": "วิชาเอก",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "minor_subject",
        "label": "วิชาโท",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "education_level",
        "label": "ระดับชั้น",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "year_level",
        "label": "ชั้นปี",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "enrollment_year",
        "label": "ปีที่เข้าศึกษา",
        "inputType": "year",
        "classification": "personal"
      },
      {
        "id": "graduation_year",
        "label": "ปีที่สำเร็จการศึกษา",
        "inputType": "year",
        "classification": "personal"
      },
      {
        "id": "gpa",
        "label": "เกรดเฉลี่ย (GPA)",
        "inputType": "number",
        "classification": "personal"
      },
      {
        "id": "previous_education",
        "label": "ประวัติการศึกษาก่อนหน้า",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "training_courses",
        "label": "หลักสูตรที่เคยอบรม",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "certificates",
        "label": "ใบประกาศนียบัตร",
        "inputType": "file",
        "classification": "sensitive"
      },
      {
        "id": "language_proficiency",
        "label": "ความสามารถทางภาษา",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "language_test_result",
        "label": "ผลสอบภาษา",
        "inputType": "number_or_file",
        "classification": "personal"
      },
      {
        "id": "academic_works",
        "label": "ผลงานทางการศึกษา",
        "inputType": "url_or_file",
        "classification": "personal"
      },
      {
        "id": "scholarships",
        "label": "ทุนการศึกษา",
        "inputType": "textarea",
        "classification": "sensitive"
      },
      {
        "id": "education_notes",
        "label": "หมายเหตุการศึกษา",
        "inputType": "textarea",
        "classification": "personal"
      }
    ],
    "sortOrder": 5
  },
  {
    "id": "career",
    "th": "ข้อมูลการทำงานและอาชีพ",
    "en": "Career & Employment",
    "fields": [
      {
        "id": "employment_status",
        "label": "สถานะการทำงาน",
        "inputType": "radio",
        "classification": "personal"
      },
      {
        "id": "current_occupation",
        "label": "อาชีพปัจจุบัน",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "job_title",
        "label": "ตำแหน่งงาน",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "company_name",
        "label": "ชื่อบริษัท",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "business_type",
        "label": "ประเภทธุรกิจ",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "department",
        "label": "แผนก",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "tenure_years",
        "label": "อายุงาน",
        "inputType": "number",
        "classification": "personal"
      },
      {
        "id": "employment_start_date",
        "label": "วันที่เริ่มทำงาน",
        "inputType": "date",
        "classification": "personal"
      },
      {
        "id": "work_arrangement",
        "label": "รูปแบบการทำงาน",
        "inputType": "radio",
        "classification": "personal"
      },
      {
        "id": "employment_history",
        "label": "ประวัติการทำงาน",
        "inputType": "repeater",
        "classification": "sensitive"
      },
      {
        "id": "salary",
        "label": "เงินเดือน",
        "inputType": "number",
        "classification": "sensitive"
      },
      {
        "id": "work_skills",
        "label": "ทักษะในการทำงาน",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "career_goals",
        "label": "เป้าหมายในอาชีพ",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "career_interests",
        "label": "อาชีพที่สนใจ",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "resume",
        "label": "Resume",
        "inputType": "file",
        "classification": "sensitive"
      },
      {
        "id": "portfolio",
        "label": "Portfolio",
        "inputType": "url_or_file",
        "classification": "personal"
      },
      {
        "id": "employment_certificate",
        "label": "หนังสือรับรองการทำงาน",
        "inputType": "file",
        "classification": "sensitive"
      }
    ],
    "sortOrder": 6
  },
  {
    "id": "financial",
    "th": "ข้อมูลทางการเงิน",
    "en": "Financial Information",
    "fields": [
      {
        "id": "monthly_income",
        "label": "รายได้ต่อเดือน",
        "inputType": "number",
        "classification": "restricted"
      },
      {
        "id": "additional_income",
        "label": "รายได้เสริม",
        "inputType": "number",
        "classification": "restricted"
      },
      {
        "id": "monthly_expenses",
        "label": "ค่าใช้จ่ายต่อเดือน",
        "inputType": "number",
        "classification": "restricted"
      },
      {
        "id": "recurring_expenses",
        "label": "ค่าใช้จ่ายประจำ",
        "inputType": "repeater",
        "classification": "restricted"
      },
      {
        "id": "savings",
        "label": "เงินออม",
        "inputType": "number",
        "classification": "restricted"
      },
      {
        "id": "investments",
        "label": "เงินลงทุน",
        "inputType": "number",
        "classification": "restricted"
      },
      {
        "id": "investment_types",
        "label": "ประเภทการลงทุน",
        "inputType": "checkbox",
        "classification": "restricted"
      },
      {
        "id": "liabilities",
        "label": "หนี้สิน",
        "inputType": "number",
        "classification": "restricted"
      },
      {
        "id": "savings_goals",
        "label": "เป้าหมายการออม",
        "inputType": "textarea",
        "classification": "sensitive"
      },
      {
        "id": "financial_goals",
        "label": "เป้าหมายทางการเงิน",
        "inputType": "textarea",
        "classification": "sensitive"
      },
      {
        "id": "account_types",
        "label": "ประเภทบัญชีที่ใช้",
        "inputType": "checkbox",
        "classification": "restricted"
      },
      {
        "id": "currency",
        "label": "สกุลเงินที่ใช้",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "insurance_types",
        "label": "ประเภทประกัน",
        "inputType": "checkbox",
        "classification": "sensitive"
      },
      {
        "id": "installment_obligations",
        "label": "ภาระผ่อนชำระ",
        "inputType": "repeater",
        "classification": "restricted"
      }
    ],
    "sortOrder": 7
  },
  {
    "id": "skills",
    "th": "ข้อมูลทักษะและความสามารถ",
    "en": "Skills & Abilities",
    "fields": [
      {
        "id": "computer_skills",
        "label": "ทักษะด้านคอมพิวเตอร์",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "language_skills",
        "label": "ทักษะด้านภาษา",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "communication_skill",
        "label": "ทักษะการสื่อสาร",
        "inputType": "rating_or_dropdown",
        "classification": "personal"
      },
      {
        "id": "teamwork_skill",
        "label": "ทักษะการทำงานเป็นทีม",
        "inputType": "rating_or_dropdown",
        "classification": "personal"
      },
      {
        "id": "problem_solving_skill",
        "label": "ทักษะการแก้ปัญหา",
        "inputType": "rating_or_dropdown",
        "classification": "personal"
      },
      {
        "id": "technical_skills",
        "label": "ทักษะด้านเทคนิค",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "artistic_skills",
        "label": "ทักษะด้านศิลปะ",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "sports_skills",
        "label": "ทักษะด้านกีฬา",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "software_skills",
        "label": "โปรแกรมที่ใช้งานได้",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "tool_skills",
        "label": "เครื่องมือที่ใช้งานได้",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "special_abilities",
        "label": "ความสามารถพิเศษ",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "skill_certificates",
        "label": "ใบรับรองทักษะ",
        "inputType": "file",
        "classification": "personal"
      },
      {
        "id": "expertise_level",
        "label": "ระดับความเชี่ยวชาญ",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "work_samples",
        "label": "ตัวอย่างผลงาน",
        "inputType": "url_or_file",
        "classification": "personal"
      }
    ],
    "sortOrder": 8
  },
  {
    "id": "interests",
    "th": "ข้อมูลความสนใจและงานอดิเรก",
    "en": "Interests & Hobbies",
    "fields": [
      {
        "id": "hobbies",
        "label": "งานอดิเรก",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "favorite_sports",
        "label": "กีฬาที่ชอบ",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "favorite_music",
        "label": "เพลงที่ชอบ",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "favorite_music_genres",
        "label": "แนวเพลงที่ชอบ",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "favorite_movies",
        "label": "ภาพยนตร์ที่ชอบ",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "favorite_book_genres",
        "label": "ประเภทหนังสือที่ชอบ",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "games_played",
        "label": "เกมที่เล่น",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "favorite_foods",
        "label": "อาหารที่ชอบ",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "favorite_drinks",
        "label": "เครื่องดื่มที่ชอบ",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "favorite_animals",
        "label": "สัตว์ที่ชอบ",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "favorite_places",
        "label": "สถานที่ที่ชอบ",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "free_time_activities",
        "label": "กิจกรรมยามว่าง",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "favorite_people",
        "label": "บุคคลที่ชื่นชอบ",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "special_interests",
        "label": "สิ่งที่สนใจเป็นพิเศษ",
        "inputType": "tag",
        "classification": "personal"
      }
    ],
    "sortOrder": 9
  },
  {
    "id": "lifestyle",
    "th": "ข้อมูลไลฟ์สไตล์และพฤติกรรม",
    "en": "Lifestyle & Habits",
    "fields": [
      {
        "id": "wake_up_time",
        "label": "เวลาตื่นนอน",
        "inputType": "time",
        "classification": "personal"
      },
      {
        "id": "sleep_time",
        "label": "เวลานอน",
        "inputType": "time",
        "classification": "personal"
      },
      {
        "id": "work_or_study_time",
        "label": "เวลาทำงานหรือเรียน",
        "inputType": "time",
        "classification": "personal"
      },
      {
        "id": "lifestyle_pattern",
        "label": "รูปแบบการใช้ชีวิต",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "weekly_exercise",
        "label": "การออกกำลังกายต่อสัปดาห์",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "diet_types",
        "label": "รูปแบบอาหาร",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "eating_behavior",
        "label": "พฤติกรรมการรับประทานอาหาร",
        "inputType": "textarea",
        "classification": "sensitive"
      },
      {
        "id": "daily_transport",
        "label": "การเดินทางประจำวัน",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "leisure_time",
        "label": "การใช้เวลาว่าง",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "technology_habits",
        "label": "พฤติกรรมการใช้เทคโนโลยี",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "smoking",
        "label": "การสูบบุหรี่",
        "inputType": "radio_optional",
        "classification": "sensitive"
      },
      {
        "id": "alcohol_use",
        "label": "การดื่มเครื่องดื่มแอลกอฮอล์",
        "inputType": "radio_optional",
        "classification": "sensitive"
      },
      {
        "id": "pets",
        "label": "สัตว์เลี้ยง",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "life_improvement",
        "label": "สิ่งที่ต้องการปรับปรุงในชีวิต",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "daily_routine",
        "label": "กิจวัตรประจำวัน",
        "inputType": "textarea",
        "classification": "personal"
      }
    ],
    "sortOrder": 10
  },
  {
    "id": "goals",
    "th": "ข้อมูลเป้าหมายและแผนชีวิต",
    "en": "Goals & Personal Development",
    "fields": [
      {
        "id": "short_term_goals",
        "label": "เป้าหมายระยะสั้น",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "medium_term_goals",
        "label": "เป้าหมายระยะกลาง",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "long_term_goals",
        "label": "เป้าหมายระยะยาว",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "education_goals",
        "label": "เป้าหมายด้านการศึกษา",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "career_goals_plan",
        "label": "เป้าหมายด้านอาชีพ",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "health_goals",
        "label": "เป้าหมายด้านสุขภาพ",
        "inputType": "textarea",
        "classification": "sensitive"
      },
      {
        "id": "financial_goals_plan",
        "label": "เป้าหมายด้านการเงิน",
        "inputType": "textarea",
        "classification": "sensitive"
      },
      {
        "id": "learning_interests",
        "label": "สิ่งที่ต้องการเรียนรู้",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "skills_to_develop",
        "label": "ทักษะที่ต้องการพัฒนา",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "achievement_goals",
        "label": "สิ่งที่อยากทำให้สำเร็จ",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "goal_deadline",
        "label": "กำหนดเวลาของเป้าหมาย",
        "inputType": "date",
        "classification": "personal"
      },
      {
        "id": "goal_status",
        "label": "สถานะของเป้าหมาย",
        "inputType": "dropdown",
        "classification": "personal"
      }
    ],
    "sortOrder": 11
  },
  {
    "id": "residence",
    "th": "ข้อมูลที่อยู่อาศัยและทรัพย์สิน",
    "en": "Residence & Assets",
    "fields": [
      {
        "id": "residence_type",
        "label": "ลักษณะที่อยู่อาศัย",
        "inputType": "dropdown",
        "classification": "sensitive"
      },
      {
        "id": "residence_status",
        "label": "สถานะที่อยู่อาศัย",
        "inputType": "radio",
        "classification": "sensitive"
      },
      {
        "id": "resident_count",
        "label": "จำนวนผู้อยู่อาศัย",
        "inputType": "number",
        "classification": "sensitive"
      },
      {
        "id": "residence_province",
        "label": "จังหวัดที่พักอาศัย",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "house_type",
        "label": "ประเภทบ้าน",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "vehicles_owned",
        "label": "ยานพาหนะที่มี",
        "inputType": "checkbox",
        "classification": "sensitive"
      },
      {
        "id": "vehicle_models",
        "label": "รุ่นยานพาหนะ",
        "inputType": "text",
        "classification": "sensitive"
      },
      {
        "id": "pet_count",
        "label": "จำนวนสัตว์เลี้ยง",
        "inputType": "number",
        "classification": "personal"
      },
      {
        "id": "assets_inventory",
        "label": "ทรัพย์สินที่ต้องการบันทึก",
        "inputType": "repeater",
        "classification": "restricted"
      },
      {
        "id": "insurable_assets",
        "label": "ทรัพย์สินที่ต้องการทำประกัน",
        "inputType": "repeater",
        "classification": "restricted"
      }
    ],
    "sortOrder": 12
  },
  {
    "id": "travel",
    "th": "ข้อมูลการเดินทาง",
    "en": "Travel Information",
    "fields": [
      {
        "id": "visited_countries",
        "label": "ประเทศที่เคยเดินทางไป",
        "inputType": "multiselect",
        "classification": "personal"
      },
      {
        "id": "visited_provinces",
        "label": "จังหวัดที่เคยเดินทางไป",
        "inputType": "multiselect",
        "classification": "personal"
      },
      {
        "id": "desired_countries",
        "label": "ประเทศที่อยากไป",
        "inputType": "multiselect",
        "classification": "personal"
      },
      {
        "id": "favorite_destinations",
        "label": "สถานที่ท่องเที่ยวที่ชอบ",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "travel_style",
        "label": "รูปแบบการท่องเที่ยว",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "travel_transport",
        "label": "พาหนะที่ใช้เดินทาง",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "passport_number",
        "label": "หมายเลขหนังสือเดินทาง",
        "inputType": "text",
        "classification": "restricted"
      },
      {
        "id": "passport_expiry",
        "label": "วันหมดอายุหนังสือเดินทาง",
        "inputType": "date",
        "classification": "restricted"
      },
      {
        "id": "travel_history",
        "label": "ประวัติการเดินทาง",
        "inputType": "repeater",
        "classification": "sensitive"
      },
      {
        "id": "regular_travel_companions",
        "label": "ผู้ร่วมเดินทางประจำ",
        "inputType": "text",
        "classification": "sensitive"
      }
    ],
    "sortOrder": 13
  },
  {
    "id": "digital",
    "th": "ข้อมูลดิจิทัลและเทคโนโลยี",
    "en": "Digital Profile",
    "fields": [
      {
        "id": "operating_systems",
        "label": "ระบบปฏิบัติการที่ใช้",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "devices_used",
        "label": "อุปกรณ์ที่ใช้งาน",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "phone_model",
        "label": "รุ่นโทรศัพท์",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "computer_brand",
        "label": "แบรนด์คอมพิวเตอร์",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "platforms_used",
        "label": "แพลตฟอร์มที่ใช้งาน",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "technology_proficiency",
        "label": "ความถนัดด้านเทคโนโลยี",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "technology_interests",
        "label": "ความสนใจด้านเทคโนโลยี",
        "inputType": "tag",
        "classification": "personal"
      },
      {
        "id": "frequently_used_websites",
        "label": "เว็บไซต์ที่ใช้งานบ่อย",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "social_channels",
        "label": "ช่องทางโซเชียลมีเดีย",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "internet_usage_pattern",
        "label": "รูปแบบการใช้อินเทอร์เน็ต",
        "inputType": "dropdown",
        "classification": "personal"
      }
    ],
    "sortOrder": 14
  },
  {
    "id": "legal",
    "th": "ข้อมูลกฎหมายและเอกสารส่วนตัว",
    "en": "Legal & Documents",
    "fields": [
      {
        "id": "identity_document_types",
        "label": "ประเภทเอกสารประจำตัว",
        "inputType": "checkbox",
        "classification": "restricted"
      },
      {
        "id": "national_id_document",
        "label": "บัตรประชาชน",
        "inputType": "file",
        "classification": "restricted"
      },
      {
        "id": "passport_document",
        "label": "หนังสือเดินทาง",
        "inputType": "file",
        "classification": "restricted"
      },
      {
        "id": "driving_license",
        "label": "ใบขับขี่",
        "inputType": "file",
        "classification": "restricted"
      },
      {
        "id": "house_registration",
        "label": "เอกสารทะเบียนบ้าน",
        "inputType": "file",
        "classification": "restricted"
      },
      {
        "id": "education_documents",
        "label": "เอกสารรับรองการศึกษา",
        "inputType": "file",
        "classification": "restricted"
      },
      {
        "id": "employment_documents",
        "label": "เอกสารการทำงาน",
        "inputType": "file",
        "classification": "restricted"
      },
      {
        "id": "insurance_documents",
        "label": "เอกสารประกัน",
        "inputType": "file",
        "classification": "restricted"
      },
      {
        "id": "document_expiry",
        "label": "วันหมดอายุเอกสาร",
        "inputType": "date",
        "classification": "restricted"
      },
      {
        "id": "document_notes",
        "label": "หมายเหตุเกี่ยวกับเอกสาร",
        "inputType": "textarea",
        "classification": "restricted"
      }
    ],
    "sortOrder": 15
  },
  {
    "id": "accessibility",
    "th": "ข้อมูลความต้องการพิเศษและการเข้าถึง",
    "en": "Accessibility & Special Needs",
    "fields": [
      {
        "id": "accessibility_needs",
        "label": "ความต้องการด้านการเข้าถึง",
        "inputType": "checkbox",
        "classification": "sensitive"
      },
      {
        "id": "visual_impairment",
        "label": "ความบกพร่องทางการมองเห็น",
        "inputType": "textarea_optional",
        "classification": "special_category"
      },
      {
        "id": "hearing_impairment",
        "label": "ความบกพร่องทางการได้ยิน",
        "inputType": "textarea_optional",
        "classification": "special_category"
      },
      {
        "id": "mobility_restrictions",
        "label": "ข้อจำกัดในการเคลื่อนไหว",
        "inputType": "textarea_optional",
        "classification": "special_category"
      },
      {
        "id": "assistive_devices",
        "label": "อุปกรณ์ช่วยเหลือที่ใช้",
        "inputType": "textarea",
        "classification": "sensitive"
      },
      {
        "id": "preferred_font_size",
        "label": "รูปแบบตัวอักษรที่ต้องการ",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "preferred_site_language",
        "label": "ภาษาที่ต้องการใช้งานเว็บไซต์",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "display_preferences",
        "label": "การตั้งค่าการแสดงผล",
        "inputType": "checkbox",
        "classification": "personal"
      }
    ],
    "sortOrder": 16
  },
  {
    "id": "personality",
    "th": "ข้อมูลบุคลิกภาพและความชอบส่วนตัว",
    "en": "Personality & Preferences",
    "fields": [
      {
        "id": "overall_personality",
        "label": "ลักษณะนิสัยโดยรวม",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "personal_strengths",
        "label": "จุดแข็งของตัวเอง",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "development_areas",
        "label": "จุดที่ต้องการพัฒนา",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "preferred_work_style",
        "label": "รูปแบบการทำงานที่ชอบ",
        "inputType": "radio",
        "classification": "personal"
      },
      {
        "id": "preferred_learning_style",
        "label": "รูปแบบการเรียนรู้ที่ชอบ",
        "inputType": "radio",
        "classification": "personal"
      },
      {
        "id": "solo_or_team",
        "label": "การทำงานคนเดียวหรือเป็นทีม",
        "inputType": "radio",
        "classification": "personal"
      },
      {
        "id": "preferred_environment",
        "label": "สภาพแวดล้อมที่ชอบ",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "favorite_color",
        "label": "สีที่ชอบ",
        "inputType": "color",
        "classification": "personal"
      },
      {
        "id": "clothing_style",
        "label": "สไตล์การแต่งตัว",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "communication_preference",
        "label": "รูปแบบการสื่อสารที่ชอบ",
        "inputType": "dropdown",
        "classification": "personal"
      },
      {
        "id": "personal_motto",
        "label": "คติประจำใจ",
        "inputType": "text",
        "classification": "personal"
      },
      {
        "id": "personal_values",
        "label": "ค่านิยมส่วนตัว",
        "inputType": "textarea",
        "classification": "personal"
      }
    ],
    "sortOrder": 17
  },
  {
    "id": "activities",
    "th": "ข้อมูลกิจกรรมและประสบการณ์",
    "en": "Activities & Experiences",
    "fields": [
      {
        "id": "activities_joined",
        "label": "กิจกรรมที่เคยเข้าร่วม",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "volunteer_experience",
        "label": "ประสบการณ์จิตอาสา",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "leadership_experience",
        "label": "ประสบการณ์เป็นผู้นำ",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "teamwork_experience",
        "label": "ประสบการณ์ทำงานเป็นทีม",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "competitions_joined",
        "label": "การแข่งขันที่เคยเข้าร่วม",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "awards_received",
        "label": "รางวัลที่เคยได้รับ",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "proudest_works",
        "label": "ผลงานที่ภาคภูมิใจ",
        "inputType": "textarea",
        "classification": "personal"
      },
      {
        "id": "social_activities",
        "label": "กิจกรรมทางสังคม",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "life_experiences",
        "label": "ประสบการณ์สำคัญในชีวิต",
        "inputType": "textarea",
        "classification": "sensitive"
      },
      {
        "id": "activity_photos",
        "label": "ภาพกิจกรรม",
        "inputType": "file",
        "classification": "personal"
      }
    ],
    "sortOrder": 18
  },
  {
    "id": "social",
    "th": "ข้อมูลความสัมพันธ์และเครือข่ายทางสังคม",
    "en": "Social & Relationships",
    "fields": [
      {
        "id": "relationship_status",
        "label": "สถานะความสัมพันธ์",
        "inputType": "dropdown",
        "classification": "sensitive"
      },
      {
        "id": "important_people",
        "label": "บุคคลสำคัญในชีวิต",
        "inputType": "textarea",
        "classification": "sensitive"
      },
      {
        "id": "communities",
        "label": "กลุ่มหรือชุมชนที่เข้าร่วม",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "member_organizations",
        "label": "องค์กรที่เป็นสมาชิก",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "professional_networks",
        "label": "เครือข่ายทางวิชาชีพ",
        "inputType": "repeater",
        "classification": "personal"
      },
      {
        "id": "social_activities_interest",
        "label": "กิจกรรมทางสังคมที่สนใจ",
        "inputType": "checkbox",
        "classification": "personal"
      },
      {
        "id": "social_contact_channels",
        "label": "ช่องทางการติดต่อทางสังคม",
        "inputType": "url",
        "classification": "personal"
      }
    ],
    "sortOrder": 19
  },
  {
    "id": "account_privacy",
    "th": "ข้อมูลบัญชีและความเป็นส่วนตัว",
    "en": "Account & Privacy",
    "fields": [
      {
        "id": "username",
        "label": "ชื่อผู้ใช้งาน",
        "inputType": "text",
        "classification": "account_internal"
      },
      {
        "id": "login_email",
        "label": "อีเมลสำหรับเข้าสู่ระบบ",
        "inputType": "email",
        "classification": "account_internal"
      },
      {
        "id": "authentication_settings",
        "label": "การยืนยันตัวตน",
        "inputType": "authentication_setting",
        "classification": "account_internal"
      },
      {
        "id": "notification_settings",
        "label": "การแจ้งเตือน",
        "inputType": "switch",
        "classification": "account_internal"
      },
      {
        "id": "site_language",
        "label": "ภาษาของเว็บไซต์",
        "inputType": "dropdown",
        "classification": "account_internal"
      },
      {
        "id": "site_theme",
        "label": "ธีมเว็บไซต์",
        "inputType": "radio",
        "classification": "account_internal"
      },
      {
        "id": "profile_visibility",
        "label": "การแสดงโปรไฟล์",
        "inputType": "radio",
        "classification": "account_internal"
      },
      {
        "id": "data_sharing_preferences",
        "label": "การอนุญาตให้ใช้ข้อมูล",
        "inputType": "checkbox",
        "classification": "account_internal"
      },
      {
        "id": "marketing_consent",
        "label": "การอนุญาตรับข่าวสาร",
        "inputType": "checkbox",
        "classification": "account_internal"
      },
      {
        "id": "download_personal_data",
        "label": "การดาวน์โหลดข้อมูลส่วนตัว",
        "inputType": "button",
        "classification": "account_internal"
      },
      {
        "id": "delete_account",
        "label": "การลบบัญชี",
        "inputType": "button",
        "classification": "account_internal"
      },
      {
        "id": "device_management",
        "label": "การจัดการอุปกรณ์ที่เข้าสู่ระบบ",
        "inputType": "device_management",
        "classification": "account_internal"
      },
      {
        "id": "active_sessions",
        "label": "เซสชันที่เข้าสู่ระบบ",
        "inputType": "device_management",
        "classification": "account_internal"
      }
    ],
    "sortOrder": 20
  }
];

export const PROFILE_CATEGORIES = RAW.map((category) => ({
  id: category.id,
  labelTh: category.th,
  labelEn: category.en,
  sortOrder: category.sortOrder,
  fields: category.fields.map((field, index) => ({
    id: field.id,
    labelTh: field.label,
    labelEn: field.id.replaceAll("_", " "),
    inputType: field.inputType,
    classification: field.classification === "personal" && field.id === "exercise_frequency" ? "sensitive" : field.classification,
    sortOrder: index + 1,
    partnerShareable: false,
    explicitConsentRequired: true
  }))
}));

export const PROFILE_FIELD_COUNT = PROFILE_CATEGORIES.reduce(
  (total, category) => total + category.fields.length, 0
);

export function getProfileField(fieldId) {
  for (const category of PROFILE_CATEGORIES) {
    const field = category.fields.find((candidate) => candidate.id === fieldId);
    if (field) return { ...field, categoryId: category.id };
  }
  return null;
}

export function getProfileProgress(values = {}) {
  const fields = PROFILE_CATEGORIES.flatMap((category) => category.fields)
    .filter((field) => field.classification !== "account_internal");
  const completed = fields.filter((field) => {
    const value = values[field.id];
    return value !== undefined && value !== null && value !== "";
  }).length;
  return {
    completed,
    total: fields.length,
    remaining: fields.length - completed,
    percentage: fields.length === 0 ? 0 : Math.round((completed / fields.length) * 100)
  };
}
