
import { type SlideData } from './types';

export const SLIDES_DATA: SlideData[] = [
  {
    id: 1,
    type: 'title',
    title: 'Case Study 3: Cybersecurity Breach in a Small Business',
    subtitle: 'A comprehensive analysis and response plan.',
    presenter: 'Presented by: [Your Name]',
    date: 'Date: [Date of Presentation]',
  },
  {
    id: 2,
    type: 'overview',
    title: 'Case Study Overview',
    points: [
      { heading: 'Who', description: 'A small online retail shop.' },
      { heading: 'What Happened', description: 'A cybersecurity breach resulted in the theft of customer data.' },
      { 
        heading: 'Known Causes', 
        description: 'The company used weak passwords and outdated antivirus software.' 
      },
      { heading: 'Objective', description: 'To analyze the failures, recommend solutions, and create a foundational cybersecurity policy to prevent future incidents.' },
    ],
  },
  {
    id: 3,
    type: 'content',
    title: 'Task 1 - Identify System Vulnerabilities',
    intro: 'The case explicitly mentions two vulnerabilities, but these point to broader, systemic issues within the company\'s security posture.',
    points: [
      'Weak Password Security: This is a critical access control failure.',
      'Outdated Security Software: This is an endpoint protection and patch management failure.',
      'Lack of Security Policies: The existence of the first two issues implies there were no formal rules or policies governing security.',
      'Insufficient User Training: Employees were likely not trained on their role in maintaining security, such as creating strong passwords.',
      'We will now look at each of these in more detail.',
    ],
  },
  {
    id: 4,
    type: 'content',
    title: 'Vulnerability Deep Dive: Weak Passwords',
    intro: 'Weak passwords are one of the easiest entry points for attackers.',
    points: [
        { heading: 'What it means', description: 'Passwords that are short, simple, use common words (like "password123"), or are easily guessable.' },
        { heading: 'How it\'s exploited', description: 'Brute-Force Attacks (automated software trying millions of combinations) and Credential Stuffing (using passwords stolen from other services).' },
        { heading: 'Consequence', description: 'This vulnerability likely gave the attacker direct access to a system containing customer data, essentially unlocking the front door for them.' },
    ]
  },
  {
    id: 5,
    type: 'content',
    title: 'Vulnerability Deep Dive: Outdated Antivirus Software',
    intro: 'Antivirus software is a critical line of defense, but it\'s only effective if it\'s up-to-date.',
    points: [
        { heading: 'What it means', description: 'The software\'s "virus definitions" – a library of known malware signatures – were old.' },
        { heading: 'How it\'s exploited', description: 'New viruses and malware are created daily. Outdated software cannot recognize or block these new threats. An attacker could have used a modern virus, delivered via email or a malicious download, which the old software simply did not see.' },
        { heading: 'Consequence', description: 'Malware, such as spyware to steal data or ransomware to lock up systems, could have been installed on the company\'s network without detection, allowing the attacker to search for and steal customer information.' },
    ]
  },
  {
    id: 6,
    type: 'content',
    title: 'Task 2 - Recommended Measures to Improve System Security',
    intro: 'To fix the identified issues and build a stronger defense, the company must adopt a multi-layered security strategy.',
    points: [
        'Implement a Strong Password Policy & Multi-Factor Authentication (MFA).',
        'Deploy Modern Endpoint Protection and Keep it Updated.',
        'Establish a Patch Management Process.',
        'Secure the Network with a Firewall.',
        'Implement the Principle of Least Privilege.',
        'Regularly Back Up Data.',
    ]
  },
  {
    id: 7,
    type: 'content',
    title: 'Recommendation 1: Strong Password Policy & MFA',
    intro: 'This directly addresses the weak password vulnerability.',
    points: [
      {
        heading: 'Password Requirements',
        description: 'Minimum 12-14 characters, mix of uppercase, lowercase, numbers, and symbols. Prohibit password reuse.',
      },
      {
        heading: 'Multi-Factor Authentication (MFA)',
        description: 'Requires two or more verification factors (e.g., password + mobile code). Even if a password is stolen, attackers can\'t get in. This one measure blocks over 99.9% of account compromise attacks.',
      }
    ]
  },
  {
    id: 8,
    type: 'content',
    title: 'Recommendation 2: Modern Endpoint Protection',
    intro: 'This is the evolution of traditional antivirus software.',
    points: [
        { heading: 'What it is', description: 'A comprehensive security solution on devices (laptops, servers) including next-gen antivirus, threat detection, and firewall management.' },
        { heading: 'Action Plan', description: 'Invest in a reputable, business-grade suite. Deploy it on all devices. Configure it to automate updates and scans to remove human error.' },
    ]
  },
  {
    id: 9,
    type: 'content',
    title: 'Task 3 - The Role of User Awareness and Training',
    intro: 'Technology alone is not enough. Employees are a critical part of a company\'s security system and can either be the weakest link or the strongest defense.',
    points: [
        { heading: 'The "Human Firewall"', description: 'A well-trained employee can spot and report threats that technology might miss.' },
        { heading: 'Why it Matters', description: 'Many attacks rely on tricking people (social engineering, phishing). Training prevents employees from revealing credentials or downloading malware.' },
        { heading: 'The Goal of Training', description: 'To build a security-conscious culture where employees understand threats and know their responsibilities in protecting data.' },
    ]
  },
  {
    id: 10,
    type: 'content',
    title: 'Key Areas for Security Awareness Training',
    intro: 'Training should be ongoing, not just a one-time event.',
    points: [
        'Phishing Scams: Teach employees how to identify suspicious emails, links, and attachments.',
        'Password Hygiene: Explain the importance of the strong password policy and why they should never share their passwords.',
        'Secure Data Handling: Instruct employees on how to handle sensitive customer data properly and the importance of not leaving it unsecured.',
        'Incident Reporting: Create a clear, blame-free process for employees to immediately report any suspected security issue. Quick reporting can significantly reduce the damage of a breach.',
    ]
  },
  {
    id: 11,
    type: 'policy',
    title: 'Task 4 - Design a Simple Cybersecurity Policy',
    intro: 'A policy formalizes the rules and sets expectations for everyone in the company. It should be clear, concise, and easy to understand.',
    policySections: [
        {
            title: 'Cybersecurity Policy for [Small Online Retail Shop]',
            points: [
                '1. Purpose: The purpose of this policy is to protect our company, our employees, and our customers from cybersecurity threats by outlining the rules for the acceptable use of our technology and data.',
                '2. Scope: This policy applies to all employees and contractors.',
            ]
        }
    ]
  },
  {
    id: 12,
    type: 'policy',
    title: 'Cybersecurity Policy (Continued)',
    policySections: [
        {
            title: '3. Key Policies',
            points: []
        },
        {
            title: 'A. Access Control Policy:',
            points: [
                'All user accounts must be protected by a strong password that is at least 12 characters long and includes uppercase letters, lowercase letters, numbers, and symbols.',
                'Multi-Factor Authentication (MFA) must be enabled on all critical accounts, including email and core business systems.',
                'Passwords must not be written down or shared.',
            ]
        },
        {
            title: 'B. Acceptable Use Policy:',
            points: [
                'Company equipment is for business purposes.',
                'Do not download or install unauthorized software.',
                'Do not open suspicious email attachments or click on unknown links.',
            ]
        }
    ]
  },
  {
    id: 13,
    type: 'policy',
    title: 'Cybersecurity Policy (Continued)',
    policySections: [
        {
            title: '3. Key Policies (Continued):',
            points: []
        },
        {
            title: 'C. Data Security:',
            points: [
                'Sensitive customer data must be handled with care and accessed only for legitimate business reasons.',
                'Do not store customer data on personal devices or insecure cloud services.',
                'All devices containing company data (laptops, phones) must be password-protected.',
            ]
        },
        {
            title: 'D. Incident Reporting:',
            points: [
                'Any suspected security incident, such as a phishing email or unusual system behavior, must be reported immediately to [Name/Department, e.g., the IT Manager].',
            ]
        }
    ]
  },
  {
    id: 14,
    type: 'conclusion',
    title: 'Summary & Conclusion',
    points: [
      { heading: 'The Problem', description: 'A data breach occurred due to fundamental security failures: weak passwords and outdated software.' },
      { heading: 'The Solution', description: 'A multi-layered approach is required: Technology (strong passwords, MFA, endpoint protection), Process (cybersecurity policy), and People (user awareness training).' },
      { heading: 'Moving Forward', description: 'Cybersecurity is not a one-time fix but an ongoing commitment. By implementing these measures, the small retail shop can significantly improve its security, protect its customers, and rebuild trust.' }
    ],
    subtitle: 'Thank you.',
    conclusion: 'Any questions?',
  },
];
