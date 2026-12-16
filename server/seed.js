const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/User');
const Resource = require('./models/Resource');

// All 20 resources below (5 per category) were fact-checked against official
// Government of India and verified support organization portals.
const verifiedResources = [
  // --- WOMEN'S RIGHTS (5) ---
  {
    title: 'Protection of Women from Domestic Violence Act, 2005 (PWDVA)',
    category: 'Rights',
    description:
      'Protects women from physical, emotional, verbal, sexual, and economic abuse within a domestic relationship. Guarantees the legal right to reside in a shared household, protection orders, monetary relief, child custody orders, and assistance through Protection Officers.',
    contactNumber: '181',
    websiteLink: 'https://www.indiacode.nic.in/handle/123456789/18956'
  },
  {
    title: 'Sexual Harassment of Women at Workplace (POSH) Act, 2013',
    category: 'Rights',
    description:
      'Mandates every workplace with 10 or more employees to form an Internal Complaints Committee (ICC) and every district to establish a Local Committee (LC) for time-bound redressal of workplace sexual harassment complaints. Complaints can be registered online via the official SHe-Box portal.',
    contactNumber: '7827170170',
    websiteLink: 'https://shebox.wcd.gov.in'
  },
  {
    title: 'Maternity Benefit (Amendment) Act, 2017',
    category: 'Rights',
    description:
      'Entitles eligible working women to 26 weeks of paid maternity leave for the first two children (12 weeks for subsequent children), 12 weeks for adoptive and commissioning mothers, mutual work-from-home options, and mandatory creche facilities in establishments with 50 or more employees.',
    contactNumber: '',
    websiteLink: 'https://www.labour.gov.in'
  },
  {
    title: 'The Dowry Prohibition Act, 1961',
    category: 'Rights',
    description:
      'Central Indian legislation prohibiting the giving, taking, or demanding of dowry before, at, or after marriage. Makes dowry demand a cognizable, non-bailable offense punishable with imprisonment and fine.',
    contactNumber: '181',
    websiteLink: 'https://www.indiacode.nic.in/handle/123456789/1679'
  },
  {
    title: 'Right to Free Legal Aid for All Women (Section 12(c))',
    category: 'Rights',
    description:
      'Every woman in India is legally entitled to completely free legal services—including advocate representation, court fee exemption, and Lok Adalat mediation—regardless of her annual income through NALSA, State, and District Legal Services Authorities.',
    contactNumber: '15100',
    websiteLink: 'https://nalsa.gov.in'
  },

  // --- GOVERNMENT SCHEMES (5) ---
  {
    title: 'One Stop Centre (Sakhi) Scheme — Mission Shakti',
    category: 'Scheme',
    description:
      'Implemented by the Ministry of Women and Child Development under Mission Shakti to provide integrated 24x7 emergency response, medical aid, police facilitation, legal counseling, psycho-social support, and temporary shelter under one roof for women affected by violence.',
    contactNumber: '181',
    websiteLink: 'https://missionshakti.wcd.gov.in'
  },
  {
    title: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
    category: 'Scheme',
    description:
      'Centrally sponsored maternity benefit scheme under Mission Shakti providing direct benefit transfer (DBT) financial assistance to eligible pregnant women and lactating mothers for wage compensation, improved maternal health, and nutrition.',
    contactNumber: '1515',
    websiteLink: 'https://pmmvy.wcd.gov.in'
  },
  {
    title: 'Beti Bachao Beti Padhao (BBBP) Scheme',
    category: 'Scheme',
    description:
      'Flagship national initiative under Mission Shakti focused on preventing gender-biased sex-selective elimination, ensuring survival and protection of the girl child, and promoting girls education, skilling, and equal participation across India.',
    contactNumber: '181',
    websiteLink: 'https://wcd.gov.in'
  },
  {
    title: 'Pradhan Mantri Ujjwala Yojana (PMUY)',
    category: 'Scheme',
    description:
      'Central government welfare scheme providing deposit-free clean LPG cooking gas connections to adult women from economically disadvantaged households to safeguard women health and reduce indoor smoke pollution.',
    contactNumber: '14438',
    websiteLink: 'https://www.pmuy.gov.in'
  },
  {
    title: 'Stand-Up India Scheme (Women Entrepreneurs)',
    category: 'Scheme',
    description:
      'Managed by SIDBI to facilitate bank loans between ₹10 lakh and ₹1 crore for women entrepreneurs setting up greenfield enterprises in manufacturing, services, agri-allied, or trading sectors.',
    contactNumber: '',
    websiteLink: 'https://www.standupmitra.in'
  },

  // --- HELPLINES (5) ---
  {
    title: 'Women Helpline Scheme (Universal Toll-Free 181)',
    category: 'Helpline',
    description:
      '24-hour toll-free telecom service across India under Mission Shakti offering immediate crisis intervention, police and ambulance coordination, referrals to One Stop Centres, and verified information on central and state women welfare schemes.',
    contactNumber: '181',
    websiteLink: 'https://missionshakti.wcd.gov.in'
  },
  {
    title: 'National Commission for Women (NCW) 24x7 Helpline',
    category: 'Helpline',
    description:
      'Round-the-clock helpline operated by the National Commission for Women (7827170170 and toll-free short code 14490) assisting women facing domestic violence, harassment, or rights violations with emergency linkage to police, hospitals, and counseling.',
    contactNumber: '7827170170',
    websiteLink: 'https://www.ncwwomenhelpline.in'
  },
  {
    title: 'National Cyber Crime Reporting Portal & Helpline (1930)',
    category: 'Helpline',
    description:
      'Dedicated Ministry of Home Affairs helpline (1930) and online reporting portal for cyber stalking, online harassment, non-consensual intimate imagery, extortion, and online financial fraud against women and children—including anonymous complaint submission.',
    contactNumber: '1930',
    websiteLink: 'https://cybercrime.gov.in'
  },
  {
    title: 'Emergency Response Support System (112) & Women Police (1091)',
    category: 'Helpline',
    description:
      'Pan-India unified emergency helpline (112) integrating Police (100), Women Police Helpline (1091), Fire (101), and Ambulance (108) with 24x7 rapid dispatch and SOS panic support through the official 112 India mobile application.',
    contactNumber: '112',
    websiteLink: 'https://112.gov.in'
  },
  {
    title: 'Tele-MANAS 24x7 Mental Health Helpline (14416)',
    category: 'Helpline',
    description:
      'Free, confidential 24x7 mental health counseling helpline operated by the Ministry of Health and Family Welfare across India in multiple regional languages for stress, trauma, anxiety, or emotional crisis support.',
    contactNumber: '14416',
    websiteLink: 'https://telemanas.mohfw.gov.in'
  },

  // --- SUPPORT ORGANIZATIONS (5) ---
  {
    title: 'National Commission for Women (NCW)',
    category: 'Organization',
    description:
      'Statutory apex body established by the Government of India in 1992 to review constitutional and legal safeguards for women, recommend legislative reforms, conduct inquiries into violations of women rights, and facilitate complaint redressal.',
    contactNumber: '011-26942369',
    websiteLink: 'https://www.ncw.nic.in'
  },
  {
    title: 'National Legal Services Authority (NALSA)',
    category: 'Organization',
    description:
      'Statutory authority constituted under the Legal Services Authorities Act, 1987 providing completely free legal representation, Lok Adalat mediation, legal counseling, and legal literacy to every woman in India under Section 12(c), irrespective of income.',
    contactNumber: '15100',
    websiteLink: 'https://nalsa.gov.in'
  },
  {
    title: 'SEWA (Self Employed Women’s Association)',
    category: 'Organization',
    description:
      'India’s largest trade union and support organization for women workers in the informal economy, founded by Ela Bhatt in 1972. Advances women’s self-reliance through legal awareness, healthcare, childcare, cooperative finance, and collective advocacy.',
    contactNumber: '+91-79-25506444',
    websiteLink: 'https://www.sewa.org'
  },
  {
    title: 'Majlis Legal Centre',
    category: 'Organization',
    description:
      'Mumbai-based all-women team of lawyers and social activists providing free legal counseling, court representation, socio-legal support, and advocacy for women and children survivors of domestic and sexual violence.',
    contactNumber: '+91-22-26661252',
    websiteLink: 'https://www.majlislaw.com'
  },
  {
    title: 'SNEHA (Society for Nutrition, Education and Health Action)',
    category: 'Organization',
    description:
      'Mumbai non-profit running community crisis counseling centers, police and hospital coordination, mental health support, and legal referrals for women and children experiencing domestic or sexual violence.',
    contactNumber: '+91-9833052684',
    websiteLink: 'https://www.snehamumbai.org'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await User.deleteMany({});
    await Resource.deleteMany({});

    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    await User.create({
      name: 'SakhiSethu Admin',
      email: 'admin@sakhisethu.org',
      password: hashedPassword,
      role: 'admin'
    });

    await Resource.insertMany(verifiedResources);
    console.log(
      `Seeded Admin (admin@sakhisethu.org / Admin@123) and ${verifiedResources.length} verified official resources!`
    );
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Database seed failed:', err.message);
    process.exit(1);
  }
};

seedDatabase();
