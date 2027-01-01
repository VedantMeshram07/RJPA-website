-- Text improvements and spelling fixes. REPLACE only matches the original wording, so admin edits are kept.
BEGIN;
UPDATE content_blocks SET
 body_mr=REPLACE(body_mr,'आजच्या काळात विहार हे केवळ धार्मिक किंवा सामाजिक कार्यक्रमांचे ठिकाण न राहता विद्यार्थ्यांसाठी ज्ञान, अभ्यास, चिंतन आणि मार्गदर्शनाचे केंद्र बनावे,','आजच्या काळात विहार आणि सार्वजनिक केंद्रे ही केवळ धार्मिक कार्यक्रमांपुरती मर्यादित न राहता सर्व समाजातील गरजू विद्यार्थ्यांसाठी ज्ञान, अभ्यास, विज्ञाननिष्ठा आणि मार्गदर्शनाची केंद्रे बनावीत,'),
 body_en=REPLACE(body_en,'The main idea is that, today, a vihara should not remain only a place for religious or social programmes, but should become a centre of knowledge, study, reflection and guidance for students.','The main idea is that, today, viharas and public centres should not remain limited to religious programmes, but should become centres of knowledge, study, scientific thinking and guidance for needy students from every section of society.')
 WHERE key='about.vision';
UPDATE content_blocks SET
 body_mr=REPLACE(body_mr,'महिला विद्यार्थिनींच्या सुरक्षिततेचा विचार करून त्यांच्यासाठी अभ्यासिकेची वेळ साधारणपणे सकाळी ६ ते रात्री ८ वाजेपर्यंत ठेवण्यात येते.','सर्व विद्यार्थिनींना निर्भय व सुरक्षित वातावरणात अभ्यास करता यावा, यासाठी त्यांच्या सुरक्षिततेचा विचार करून त्यांच्यासाठी अभ्यासिकेची वेळ साधारणपणे सकाळी ६ ते रात्री ८ वाजेपर्यंत ठेवण्यात येते.'),
 body_en=REPLACE(body_en,'Considering the safety of female students, their timings are generally kept from 6 am to 8 pm.','So that all female students can study in a fearless and safe environment, their timings are generally kept from 6 am to 8 pm, keeping their safety in mind.')
 WHERE key='about.hours';
UPDATE content_blocks SET
 body_mr=REPLACE(body_mr,'डॉ. बाबासाहेब आंबेडकरांच्या सामाजिक बांधिलकीच्या विचारांतून प्रेरणा घेऊन','महात्मा जोतीराव फुले, सावित्रीबाई फुले, राजर्षी शाहू महाराज आणि भारतरत्न डॉ. बाबासाहेब आंबेडकर यांच्या ‘पे बॅक टू सोसायटी’ (समाजाचे ऋण फेडणे) या समतावादी विचारांतून प्रेरणा घेऊन'),
 body_en=REPLACE(body_en,'Inspired by Dr. Babasaheb Ambedkar''s thought of social commitment,','Inspired by the egalitarian idea of “Pay Back to Society” of Mahatma Jotirao Phule, Savitribai Phule, Rajarshi Shahu Maharaj and Bharat Ratna Dr. Babasaheb Ambedkar,')
 WHERE key='movement.paybacksociety';
UPDATE content_blocks SET
 body_mr=REPLACE(body_mr,'आज आपण एखाद्या विद्यार्थ्याला अभ्यासासाठी जागा उपलब्ध करून दिली, तर उद्या तोच विद्यार्थी अधिकारी बनून समाजाच्या उन्नतीत योगदान देऊ शकतो.','आज आपण एखाद्या गरजू विद्यार्थ्यास अभ्यासाची संधी उपलब्ध करून दिली, तर उद्या तो केवळ प्रशासकीय अधिकारीच नव्हे, तर संवेदनशील, संविधाननिष्ठ आणि समाजहितासाठी झटणारा आदर्श नागरिक घडेल.'),
 body_en=REPLACE(body_en,'If today we give a student a place to study, tomorrow that student can become an officer and contribute to society''s progress.','If today we give a needy student the opportunity to study, tomorrow that student will become not only an administrative officer but also a sensitive, Constitution-minded and ideal citizen working for the good of society.')
 WHERE key='movement.appeal';
UPDATE content_blocks SET
 body_mr=REPLACE(body_mr,'अन्यथा कायदेशिर कार्यवाही करण्यात येईल','अन्यथा शिस्तभंगाची कारवाई करण्यात येईल'),
 body_en=REPLACE(body_en,'otherwise legal action will be taken','otherwise disciplinary action will be taken')
 WHERE key='rules.note';
UPDATE rules SET text_mr='अभ्यासिकेत मोबाईल सायलेंट मोडवर ठेवावा (केवळ शैक्षणिक व्हिडिओ/ऑनलाइन अभ्यासासाठी हेडफोनचा वापर करता येईल). अभ्यासिकेच्या आवारात मोबाईलवर बोलण्यास सक्त मनाई आहे.',
 text_en='Keep mobile phones on silent mode (headphones may be used only for educational videos or online study). Talking on the phone anywhere in the premises is strictly prohibited.'
 WHERE id='rule5' AND text_mr='अभ्यासिकेत मोबाईल बंद ठेवावा. अभ्यासिकेच्या आवारात मोबाईल वर बोलण्यास सक्त मनाई आहे.';
UPDATE rules SET text_mr='अभ्यासिकेत जात, धर्म, लिंग असा कोणताही भेदभाव न करता समता, बंधुता, वैज्ञानिक दृष्टिकोन, प्रामाणिकपणा आणि परस्पर सन्मान पाळणे बंधनकारक आहे.',
 text_en='Equality, fraternity, a scientific outlook, honesty and mutual respect must be observed in the abhyasika, without any discrimination of caste, religion or gender.'
 WHERE id='rule12' AND text_mr LIKE '%मातृभाव%';
UPDATE rules SET text_mr='वेळोवेळी दिलेल्या सूचनांचे पालन करावे.' WHERE id='rule13' AND text_mr='वेळोवळी दिलेल्या सुचनांचे पालन करावे.';
UPDATE dir_branches SET name_mr=REPLACE(name_mr,'परचोडी','परसोडी'), name_en=REPLACE(name_en,'Parchodi','Parsodi') WHERE id='b05';
COMMIT;
