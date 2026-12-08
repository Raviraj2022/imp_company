/* TechieVenture content data. Edit text here and every page updates. */
window.TV = window.TV || {};

TV.icons = {
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 10a4 4 0 0 1-.5 8z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  data: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>'
};

TV.services = [
  ['code', 'Software development', 'Custom web and mobile applications built to scale with your business.', ['Web and mobile apps', 'APIs and integrations', 'Legacy modernization']],
  ['cloud', 'Cloud and DevOps', 'Move to the cloud safely and ship faster with automated pipelines.', ['Cloud migration', 'CI/CD automation', 'Cost optimization']],
  ['shield', 'Cybersecurity', 'Protect your data, people and reputation with proactive security.', ['Security audits', 'Penetration testing', '24/7 monitoring']],
  ['gear', 'Managed IT support', 'A reliable help desk and infrastructure team on call.', ['Help desk', 'Network and devices', 'Backup and recovery']],
  ['data', 'Data and AI', 'Turn your data into dashboards, forecasts and useful automation.', ['Analytics dashboards', 'Machine learning', 'Process automation']],
  ['pen', 'UI/UX design', 'Clear, modern interfaces that people enjoy and understand.', ['Research and wireframes', 'Design systems', 'Usability testing']]
];

TV.stack = ['React', 'Node.js', 'Python', 'Java', 'AWS', 'Azure', 'Google Cloud', 'Kubernetes', 'Docker', 'Terraform', 'PostgreSQL', 'Flutter'];

TV.works = [
  ['web', 'Retail ordering app', 'Rebuilt a regional retailer\'s ordering platform for web and mobile.', [['+42%', 'Online orders'], ['1.2s', 'Page load']], ['Web', 'React', 'Node.js'], [[40, 30, 90], [220, 90, 50]]],
  ['cloud', 'Hospital cloud migration', 'Moved 30 clinical systems to a secure, compliant cloud setup.', [['-35%', 'Hosting cost'], ['99.99%', 'Uptime']], ['Cloud', 'AWS', 'Terraform'], [[60, 50, 70], [200, 20, 40]]],
  ['sec', 'Bank security program', 'Audit, remediation and 24/7 monitoring for a mid-size lender.', [['0', 'Breaches'], ['-80%', 'Alert noise']], ['Security', 'SOC', 'Audit'], [[30, 40, 60], [240, 100, 80]]],
  ['web', 'Logistics tracking portal', 'Real-time shipment visibility for customers and drivers.', [['-60%', 'Support calls'], ['15k', 'Daily users']], ['Web', 'Python', 'Maps'], [[80, 60, 100], [160, 40, 60]]],
  ['cloud', 'SaaS platform scaling', 'Re-architected a growing SaaS product to handle ten times the traffic.', [['10x', 'Traffic handled'], ['4 min', 'Deploy time']], ['Cloud', 'Kubernetes', 'CI/CD'], [[50, 70, 80], [230, 80, 50]]],
  ['sec', 'Zero-trust rollout', 'Introduced multi-factor access and device checks across 800 staff.', [['100%', 'MFA coverage'], ['6 wks', 'Rollout']], ['Security', 'Identity', 'Policy'], [[70, 40, 60], [190, 110, 70]]]
];

TV.posts = [
  ['Cloud', 'Five signs your business is ready for the cloud', '6 min read'],
  ['Security', 'A practical security checklist for small teams', '5 min read'],
  ['Development', 'Build or buy: choosing software the right way', '7 min read'],
  ['AI', 'Where AI actually saves time in IT operations', '8 min read'],
  ['DevOps', 'Cutting deploy time from hours to minutes', '6 min read'],
  ['Design', 'Why good UX is a business metric', '4 min read']
];

TV.jobs = [
  ['Senior Full-Stack Engineer', 'Engineering · Pune or remote · Full-time'],
  ['Cloud and DevOps Engineer', 'Infrastructure · Pune · Full-time'],
  ['Security Analyst', 'Security · Remote · Full-time'],
  ['UI/UX Designer', 'Design · Pune or remote · Full-time'],
  ['Business Development Executive', 'Sales · Pune · Full-time']
];

TV.quotes = [
  ['TechieVenture rebuilt our platform on time and on budget. Their weekly demos meant no surprises.', 'Sample Client, CTO, Retail company'],
  ['Our cloud bill dropped by a third and releases went from monthly to daily.', 'Sample Client, VP Engineering, SaaS company'],
  ['They treat security as a daily practice. We finally sleep well.', 'Sample Client, COO, Financial services']
];

/* Company details used by the header, footer and contact page */
TV.company = {
  name: 'TechieVenture',
  email: 'hello@techieventure.example',
  phone: '+91 00000 00000',
  address: '12 Tech Park Road, Pune, Maharashtra 411001, India',
  hours: 'Monday to Friday, 9:30 to 18:30 IST'
};

/* One list drives the menu, footer links and active state */
TV.pages = [
  ['home', 'index.html', 'Home'],
  ['about', 'about.html', 'About'],
  ['services', 'services.html', 'Services'],
  ['work', 'case-studies.html', 'Case Studies'],
  ['insights', 'insights.html', 'Insights'],
  ['careers', 'careers.html', 'Careers'],
  ['contact', 'contact.html', 'Contact']
];
