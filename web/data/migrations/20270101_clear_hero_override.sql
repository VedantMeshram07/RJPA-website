-- The English hero line had an old admin override (with a typo) that hid the new tagline.
DELETE FROM copy_overrides WHERE locale='en' AND key='home.heroIntro' AND value LIKE 'Free entres for students%';
