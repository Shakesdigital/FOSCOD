-- ============================================================
-- FOSCOD CMS — 0041 CEDP area landing pages: project images
-- and four pathway cards
--
-- 1. Assign featured images to the five CEDP project records so
--    the Projects section on each area landing page can render
--    real featured images above the title, intro and CTA.
-- 2. Replace the three-card "Volunteer intern / Partner /
--    Donate" block on each area with four distinct pathways —
--    Volunteer, Intern, Partner with us, Donate to <area> —
--    each using a globally recognised CommunityIcon.
-- ============================================================

-- ---------- 1. Project featured images ----------
update public.projects set
  featured_image_url = '/images/projects/greening-kalagala.jpg',
  featured_image_alt = 'Community tree planting along the Mabira Forest edge'
where slug = 'greening-kalagala';

update public.projects set
  featured_image_url = '/images/projects/water-spring-protection.jpg',
  featured_image_alt = 'Protected community water spring with a collection chamber'
where slug = 'water-spring-protection-naluvule';

update public.projects set
  featured_image_url = '/images/projects/solar-water-system.jpg',
  featured_image_alt = 'Solar-powered borehole pump and storage tanks in Naluvule'
where slug = 'solar-powered-water-system-naluvule';

update public.projects set
  featured_image_url = '/images/projects/coffee-farming.jpg',
  featured_image_alt = 'Coffee farmers sorting harvested beans in Kalagala'
where slug = 'coffee-farming-mobilization';

update public.projects set
  featured_image_url = '/images/projects/carbon-credit.jpg',
  featured_image_alt = 'Household using an improved clean cookstove'
where slug = 'carbon-credit-project';

-- ---------- 2. Four pathway cards per area ----------
update public.cedp_areas set get_involved_cards = '[
  {"title":"Volunteer","body":"Join a supervised field placement in solar energy, clean cooking, or ecosystem restoration — with local support and a host-family experience.","href":"/opportunities?type=volunteer","ctaLabel":"Explore volunteering","icon":"volunteer"},
  {"title":"Intern","body":"Build practical experience through a structured internship in renewable energy, climate adaptation, or carbon finance.","href":"/opportunities?type=internship","ctaLabel":"Explore internships","icon":"intern"},
  {"title":"Partner with us","body":"Co-design clean-energy, climate, or carbon-finance partnerships around real community priorities with agreed roles and evidence.","href":"/partners","ctaLabel":"Partner with FOSCOD","icon":"partner"},
  {"title":"Donate to clean energy","body":"Fund solar installations, clean cookstoves, tree planting, and climate-resilience infrastructure with transparent reporting.","href":"/donate?program=green-skills","ctaLabel":"Start a giving inquiry","icon":"donate"}
]'::jsonb
where slug = 'clean-energy-climate-resilience';

update public.cedp_areas set get_involved_cards = '[
  {"title":"Volunteer","body":"Work on safe-water infrastructure, sanitation campaigns, or hygiene education with full local supervision and 24/7 support.","href":"/opportunities?type=volunteer","ctaLabel":"Explore volunteering","icon":"volunteer"},
  {"title":"Intern","body":"Gain field experience in WASH engineering, water-quality monitoring, or community health promotion.","href":"/opportunities?type=internship","ctaLabel":"Explore internships","icon":"intern"},
  {"title":"Partner with us","body":"Co-design WASH infrastructure, governance training, or water-quality monitoring partnerships with local committees and technical teams.","href":"/partners","ctaLabel":"Partner with FOSCOD","icon":"partner"},
  {"title":"Donate to WASH","body":"Support spring protection, solar-powered water systems, sanitation facilities, or hygiene-promotion campaigns.","href":"/donate?program=wash","ctaLabel":"Start a giving inquiry","icon":"donate"}
]'::jsonb
where slug = 'water-sanitation-health-communities';

update public.cedp_areas set get_involved_cards = '[
  {"title":"Volunteer","body":"Support climate-smart agriculture, green enterprise incubation, or women''s economic empowerment programs with field-based supervision.","href":"/opportunities?type=volunteer","ctaLabel":"Explore volunteering","icon":"volunteer"},
  {"title":"Intern","body":"Build practical experience in enterprise development, market linkages, or financial inclusion with a local host team.","href":"/opportunities?type=internship","ctaLabel":"Explore internships","icon":"intern"},
  {"title":"Partner with us","body":"Co-design enterprise-development, market-linkage, or financial-inclusion partnerships around community-identified opportunities.","href":"/partners","ctaLabel":"Partner with FOSCOD","icon":"partner"},
  {"title":"Donate to livelihoods","body":"Fund seed grants, savings groups, climate-smart agriculture, or green enterprise incubation with transparent community-led oversight.","href":"/donate?program=livelihoods","ctaLabel":"Start a giving inquiry","icon":"donate"}
]'::jsonb
where slug = 'sustainable-livelihoods-economic-empowerment';
