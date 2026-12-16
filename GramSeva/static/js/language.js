(() => {
  const translations = {
    "Home":"ಮುಖಪುಟ","Track Complaint":"ದೂರಿನ ಸ್ಥಿತಿ","Government Official":"ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ","Dashboard":"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್","Report an Issue":"ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ","Notifications":"ಅಧಿಸೂಚನೆಗಳು","Admin Panel":"ನಿರ್ವಾಹಕ ಫಲಕ","Complaints":"ದೂರುಗಳು","Login":"ಲಾಗಿನ್","Get Started":"ಪ್ರಾರಂಭಿಸಿ","Logout":"ಲಾಗ್ ಔಟ್",
    "YOUR VILLAGE, YOUR VOICE":"ನಿಮ್ಮ ಗ್ರಾಮ, ನಿಮ್ಮ ಧ್ವನಿ","DIGITAL GRAM PANCHAYAT INITIATIVE":"ಡಿಜಿಟಲ್ ಗ್ರಾಮ ಪಂಚಾಯತ್ ಉಪಕ್ರಮ","Your village.":"ನಿಮ್ಮ ಗ್ರಾಮ.","Your voice.":"ನಿಮ್ಮ ಧ್ವನಿ.","Our responsibility.":"ನಮ್ಮ ಜವಾಬ್ದಾರಿ.","Report local issues, follow every update and help make your village a better place — all from one simple platform.":"ಸ್ಥಳೀಯ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಿ, ಪ್ರತಿ ನವೀಕರಣವನ್ನು ಗಮನಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಗ್ರಾಮವನ್ನು ಉತ್ತಮಗೊಳಿಸಲು ಸಹಕರಿಸಿ — ಒಂದೇ ಸರಳ ವೇದಿಕೆಯಲ್ಲಿ.","＋ Register a complaint":"＋ ದೂರು ದಾಖಲಿಸಿ","Track complaint":"ದೂರಿನ ಸ್ಥಿತಿ ತಿಳಿಯಿರಿ","Building better villages through citizen participation":"ನಾಗರಿಕರ ಭಾಗವಹಿಸುವಿಕೆಯಿಂದ ಉತ್ತಮ ಗ್ರಾಮ ನಿರ್ಮಾಣ","Complaints registered":"ದಾಖಲಾದ ದೂರುಗಳು","Complaints resolved":"ಪರಿಹಾರವಾದ ದೂರುಗಳು","Currently active":"ಪ್ರಸ್ತುತ ಪ್ರಗತಿಯಲ್ಲಿವೆ","Online access":"ಆನ್‌ಲೈನ್ ಸೇವೆ",
    "WHAT CAN YOU REPORT?":"ನೀವು ಏನನ್ನು ವರದಿ ಮಾಡಬಹುದು?","Every village issue":"ಪ್ರತಿ ಗ್ರಾಮದ ಸಮಸ್ಯೆಯೂ","matters.":"ಮುಖ್ಯವಾಗಿದೆ.","Choose a category and tell the Panchayat what needs attention.":"ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಪಂಚಾಯತ್ ಗಮನಕ್ಕೆ ತರಬೇಕಾದ ವಿಷಯವನ್ನು ತಿಳಿಸಿ.","Roads":"ರಸ್ತೆಗಳು","Damaged roads and pathways":"ಹಾನಿಗೊಳಗಾದ ರಸ್ತೆಗಳು ಮತ್ತು ಕಾಲುದಾರಿಗಳು","Water Supply":"ನೀರಿನ ಸರಬರಾಜು","Water shortage and leakage":"ನೀರಿನ ಕೊರತೆ ಮತ್ತು ಸೋರಿಕೆ","Sanitation":"ನೈರ್ಮಲ್ಯ","Waste collection and cleanliness":"ತ್ಯಾಜ್ಯ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಸ್ವಚ್ಛತೆ","Drainage":"ಚರಂಡಿ ವ್ಯವಸ್ಥೆ","Blocked drains and flooding":"ಮುಚ್ಚಿದ ಚರಂಡಿಗಳು ಮತ್ತು ನೀರು ನಿಲ್ಲುವಿಕೆ","Streetlights":"ಬೀದಿ ದೀಪಗಳು","Non-working public lights":"ಕಾರ್ಯನಿರ್ವಹಿಸದ ಸಾರ್ವಜನಿಕ ದೀಪಗಳು","Other Issues":"ಇತರೆ ಸಮಸ್ಯೆಗಳು","Any other village concern":"ಗ್ರಾಮದ ಇತರೆ ಯಾವುದೇ ಸಮಸ್ಯೆ",
    "SIMPLE PROCESS":"ಸರಳ ಪ್ರಕ್ರಿಯೆ","From problem to":"ಸಮಸ್ಯೆಯಿಂದ","progress.":"ಪ್ರಗತಿಯವರೆಗೆ.","Three simple steps connect citizens and Panchayat officials.":"ಮೂರು ಸರಳ ಹಂತಗಳು ನಾಗರಿಕರು ಮತ್ತು ಪಂಚಾಯತ್ ಅಧಿಕಾರಿಗಳನ್ನು ಸಂಪರ್ಕಿಸುತ್ತವೆ.","Submit":"ಸಲ್ಲಿಸಿ","Track":"ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ","Resolve":"ಪರಿಹರಿಸಿ","Describe the issue, select its category and add a photo or location.":"ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ, ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಚಿತ್ರ ಅಥವಾ ಸ್ಥಳವನ್ನು ಸೇರಿಸಿ.","Use your complaint reference ID and registered mobile number to check progress.":"ಪ್ರಗತಿಯನ್ನು ತಿಳಿಯಲು ದೂರಿನ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ ಮತ್ತು ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ಬಳಸಿ.","Officials update the status and share remarks when the issue is addressed.":"ಸಮಸ್ಯೆಗೆ ಕ್ರಮ ಕೈಗೊಂಡಾಗ ಅಧಿಕಾರಿಗಳು ಸ್ಥಿತಿಯನ್ನು ನವೀಕರಿಸಿ ಟಿಪ್ಪಣಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ.",
    "OUR PURPOSE":"ನಮ್ಮ ಉದ್ದೇಶ","Better governance begins with":"ಉತ್ತಮ ಆಡಳಿತ ಆರಂಭವಾಗುವುದು","being heard.":"ನಿಮ್ಮ ಮಾತು ಕೇಳಿಸಿಕೊಳ್ಳುವುದರಿಂದ.","GramSeva supports transparent and accountable local governance. It helps citizens report community problems and gives officials an organized way to manage and resolve them.":"ಗ್ರಾಮಸೇವಾ ಪಾರದರ್ಶಕ ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತ ಸ್ಥಳೀಯ ಆಡಳಿತಕ್ಕೆ ನೆರವಾಗುತ್ತದೆ. ನಾಗರಿಕರು ಸಮುದಾಯದ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಲು ಮತ್ತು ಅಧಿಕಾರಿಗಳು ಅವುಗಳನ್ನು ಕ್ರಮಬದ್ಧವಾಗಿ ನಿರ್ವಹಿಸಿ ಪರಿಹರಿಸಲು ಇದು ಸಹಾಯ ಮಾಡುತ್ತದೆ.","A stronger community, together.":"ಒಗ್ಗಟ್ಟಿನಿಂದ ಬಲಿಷ್ಠ ಸಮುದಾಯ.","Every complaint creates an opportunity to improve public services and village life.":"ಪ್ರತಿ ದೂರೂ ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು ಮತ್ತು ಗ್ರಾಮ ಜೀವನವನ್ನು ಸುಧಾರಿಸಲು ಒಂದು ಅವಕಾಶವಾಗಿದೆ.","Become a participating citizen →":"ಭಾಗವಹಿಸುವ ನಾಗರಿಕರಾಗಿ →","YOUR VOICE MAKES A DIFFERENCE":"ನಿಮ್ಮ ಧ್ವನಿ ಬದಲಾವಣೆ ತರುತ್ತದೆ","See a problem? Help us fix it.":"ಸಮಸ್ಯೆ ಕಂಡಿದೆಯೇ? ಪರಿಹರಿಸಲು ಸಹಕರಿಸಿ.","Register today and take the first step towards a better village.":"ಇಂದೇ ನೋಂದಾಯಿಸಿ, ಉತ್ತಮ ಗ್ರಾಮದತ್ತ ಮೊದಲ ಹೆಜ್ಜೆ ಇಡಿ.","Join GramSeva →":"ಗ್ರಾಮಸೇವಾ ಸೇರಿ →",
    "ACCESS GRAMSEVA":"ಗ್ರಾಮಸೇವಾ ಪ್ರವೇಶ","One portal.":"ಒಂದೇ ಪೋರ್ಟಲ್.","Two secure sign-ins.":"ಎರಡು ಸುರಕ್ಷಿತ ಲಾಗಿನ್‌ಗಳು.","Choose the correct sign-in for your role. ನಾಗರಿಕರು ಮತ್ತು ಪಂಚಾಯತ್ ಅಧಿಕಾರಿಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ಪ್ರವೇಶ.":"ನಿಮ್ಮ ಪಾತ್ರಕ್ಕೆ ತಕ್ಕ ಲಾಗಿನ್ ಆಯ್ಕೆಮಾಡಿ. ನಾಗರಿಕರು ಮತ್ತು ಪಂಚಾಯತ್ ಅಧಿಕಾರಿಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ಪ್ರವೇಶ.","FOR CITIZENS · ನಾಗರಿಕರಿಗಾಗಿ":"ನಾಗರಿಕರಿಗಾಗಿ","Citizen Sign In":"ನಾಗರಿಕರ ಲಾಗಿನ್","Register complaints, follow approved updates and give feedback.":"ದೂರುಗಳನ್ನು ದಾಖಲಿಸಿ, ಅನುಮೋದಿತ ನವೀಕರಣಗಳನ್ನು ನೋಡಿ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಿ.","Citizen Login →":"ನಾಗರಿಕರ ಲಾಗಿನ್ →","Create citizen account":"ನಾಗರಿಕ ಖಾತೆ ರಚಿಸಿ","AUTHORIZED STAFF · ಅಧಿಕಾರಿಗಳಿಗಾಗಿ":"ಅಧಿಕೃತ ಸಿಬ್ಬಂದಿಗಾಗಿ","Government Official Sign In":"ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳ ಲಾಗಿನ್","For authorized Panchayat officials and administrators only. Official email must end in":"ಅಧಿಕೃತ ಪಂಚಾಯತ್ ಅಧಿಕಾರಿಗಳು ಮತ್ತು ನಿರ್ವಾಹಕರಿಗೆ ಮಾತ್ರ. ಅಧಿಕೃತ ಇಮೇಲ್ ಈ ವಿಳಾಸದಿಂದ ಅಂತ್ಯಗೊಳ್ಳಬೇಕು:","Official Login →":"ಅಧಿಕಾರಿಗಳ ಲಾಗಿನ್ →","ಉದಾಹರಣೆ: name@panchayath.gov.in":"ಉದಾಹರಣೆ: name@panchayath.gov.in",
    "WELCOME BACK":"ಮರಳಿ ಸ್ವಾಗತ","Your village journey continues here.":"ನಿಮ್ಮ ಗ್ರಾಮದ ಸೇವಾ ಪ್ರಯಾಣ ಇಲ್ಲಿ ಮುಂದುವರಿಯುತ್ತದೆ.","Log in to submit complaints, follow progress and stay connected with your Gram Panchayat.":"ದೂರುಗಳನ್ನು ಸಲ್ಲಿಸಲು, ಪ್ರಗತಿಯನ್ನು ತಿಳಿಯಲು ಮತ್ತು ಗ್ರಾಮ ಪಂಚಾಯತ್ ಸಂಪರ್ಕದಲ್ಲಿರಲು ಲಾಗಿನ್ ಮಾಡಿ.","GRAMSEVA ACCOUNT":"ಗ್ರಾಮಸೇವಾ ಖಾತೆ","Enter your account details to continue.":"ಮುಂದುವರಿಯಲು ನಿಮ್ಮ ಖಾತೆಯ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.","Email address":"ಇಮೇಲ್ ವಿಳಾಸ","Password":"ಪಾಸ್‌ವರ್ಡ್","Enter your password":"ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ","New to GramSeva?":"ಗ್ರಾಮಸೇವಾಕ್ಕೆ ಹೊಸಬರೇ?","Create an account":"ಖಾತೆ ರಚಿಸಿ","Are you a Panchayat official?":"ನೀವು ಪಂಚಾಯತ್ ಅಧಿಕಾರಿಯೇ?","Government official login":"ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳ ಲಾಗಿನ್",
    "JOIN YOUR COMMUNITY":"ನಿಮ್ಮ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿ","Every voice can make a difference.":"ಪ್ರತಿಯೊಂದು ಧ್ವನಿಯೂ ಬದಲಾವಣೆ ತರಬಲ್ಲದು.","Create your citizen account to report local issues and follow their progress.":"ಸ್ಥಳೀಯ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಲು ಮತ್ತು ಅವುಗಳ ಪ್ರಗತಿಯನ್ನು ತಿಳಿಯಲು ನಾಗರಿಕ ಖಾತೆ ರಚಿಸಿ.","CITIZEN REGISTRATION":"ನಾಗರಿಕರ ನೋಂದಣಿ","Create your account":"ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಿ","All fields are required unless marked optional.":"ಐಚ್ಛಿಕ ಎಂದು ಸೂಚಿಸದ ಎಲ್ಲಾ ವಿವರಗಳು ಕಡ್ಡಾಯ.","Full name":"ಪೂರ್ಣ ಹೆಸರು","Enter your full name":"ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ","Mobile number":"ಮೊಬೈಲ್ ಸಂಖ್ಯೆ","10-digit mobile number":"10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ","Village name":"ಗ್ರಾಮದ ಹೆಸರು","Your village":"ನಿಮ್ಮ ಗ್ರಾಮ","At least 8 characters":"ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳು","Already registered?":"ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿದ್ದೀರಾ?",
    "AUTHORIZED GOVERNMENT ACCESS":"ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪ್ರವೇಶ","Review complaints. Recommend action. Serve your village.":"ದೂರುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಕ್ರಮ ಶಿಫಾರಸು ಮಾಡಿ. ನಿಮ್ಮ ಗ್ರಾಮಕ್ಕೆ ಸೇವೆ ಸಲ್ಲಿಸಿ.","Government officials can review assigned complaints and submit recommendations. Updates become visible to citizens only after administrator approval.":"ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳು ತಮಗೆ ಹಂಚಲಾದ ದೂರುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಶಿಫಾರಸುಗಳನ್ನು ಸಲ್ಲಿಸಬಹುದು. ನಿರ್ವಾಹಕರ ಅನುಮೋದನೆಯ ನಂತರವೇ ನವೀಕರಣಗಳು ನಾಗರಿಕರಿಗೆ ಕಾಣಿಸುತ್ತವೆ.","GRAMSEVA GOVERNMENT WORKSPACE":"ಗ್ರಾಮಸೇವಾ ಸರ್ಕಾರಿ ಕಾರ್ಯಕ್ಷೇತ್ರ","Official sign in":"ಅಧಿಕಾರಿಗಳ ಲಾಗಿನ್","Use the official account created by the GramSeva administrator. Email must end in":"ಗ್ರಾಮಸೇವಾ ನಿರ್ವಾಹಕರು ರಚಿಸಿದ ಅಧಿಕೃತ ಖಾತೆಯನ್ನು ಬಳಸಿ. ಇಮೇಲ್ ಈ ವಿಳಾಸದಿಂದ ಅಂತ್ಯಗೊಳ್ಳಬೇಕು:","Official email address":"ಅಧಿಕೃತ ಇಮೇಲ್ ವಿಳಾಸ","Enter government workspace →":"ಸರ್ಕಾರಿ ಕಾರ್ಯಕ್ಷೇತ್ರಕ್ಕೆ ಪ್ರವೇಶಿಸಿ →","← Return to citizen login":"← ನಾಗರಿಕರ ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ","Access is restricted to accounts with the Government Official or Administrator role. Citizens cannot sign in here. Example: name@panchayath.gov.in.":"ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ ಅಥವಾ ನಿರ್ವಾಹಕ ಪಾತ್ರದ ಖಾತೆಗಳಿಗೆ ಮಾತ್ರ ಪ್ರವೇಶ. ನಾಗರಿಕರು ಇಲ್ಲಿ ಲಾಗಿನ್ ಆಗಲು ಸಾಧ್ಯವಿಲ್ಲ. ಉದಾಹರಣೆ: name@panchayath.gov.in.",
    "COMPLAINT TRACKING":"ದೂರಿನ ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ","Every update,":"ಪ್ರತಿ ನವೀಕರಣವೂ,","in sight.":"ನಿಮ್ಮ ಗಮನಕ್ಕೆ.","Enter your complaint reference ID and the mobile number registered with the complaint to check its latest status.":"ದೂರಿನ ಇತ್ತೀಚಿನ ಸ್ಥಿತಿಯನ್ನು ತಿಳಿಯಲು ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ ಮತ್ತು ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.","Complaint reference ID":"ದೂರಿನ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ","Registered mobile number":"ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ","Track complaint →":"ದೂರಿನ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ →","For privacy, tracking requires both your reference ID and registered mobile number.":"ಗೌಪ್ಯತೆಗಾಗಿ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ ಮತ್ತು ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಎರಡೂ ಅಗತ್ಯ.","TRACKING RESULT":"ಸ್ಥಿತಿ ವಿವರ","Latest approved remarks":"ಇತ್ತೀಚಿನ ಅನುಮೋದಿತ ಟಿಪ್ಪಣಿಗಳು","Approved by":"ಅನುಮೋದಿಸಿದವರು",
    "PANCHAYAT CONTROL CENTER":"ಪಂಚಾಯತ್ ನಿಯಂತ್ರಣ ಕೇಂದ್ರ","Dashboard overview":"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಅವಲೋಕನ","Manage complaints":"ದೂರುಗಳನ್ನು ನಿರ್ವಹಿಸಿ","↓ Export CSV":"↓ CSV ಡೌನ್‌ಲೋಡ್","Total complaints":"ಒಟ್ಟು ದೂರುಗಳು","Submitted":"ಸಲ್ಲಿಸಲಾಗಿದೆ","Under Review":"ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ","In Progress":"ಪ್ರಗತಿಯಲ್ಲಿದೆ","Resolved":"ಪರಿಹರಿಸಲಾಗಿದೆ","Rejected":"ತಿರಸ್ಕರಿಸಲಾಗಿದೆ","Recent complaints":"ಇತ್ತೀಚಿನ ದೂರುಗಳು","Latest citizen submissions.":"ನಾಗರಿಕರ ಇತ್ತೀಚಿನ ದೂರುಗಳು.","View all →":"ಎಲ್ಲವನ್ನೂ ನೋಡಿ →","Reference":"ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ","Citizen":"ನಾಗರಿಕ","Category":"ವರ್ಗ","Status":"ಸ್ಥಿತಿ","No complaints registered yet.":"ಇನ್ನೂ ಯಾವುದೇ ದೂರು ದಾಖಲಾಗಿಲ್ಲ.","Category overview":"ವರ್ಗಗಳ ಅವಲೋಕನ","Complaints received by category.":"ವರ್ಗವಾರು ಸ್ವೀಕರಿಸಿದ ದೂರುಗಳು.","Keep records up to date":"ದಾಖಲೆಗಳನ್ನು ನವೀಕರಿಸಿ","Review new submissions and add remarks when status changes.":"ಹೊಸ ದೂರುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸ್ಥಿತಿ ಬದಲಾದಾಗ ಟಿಪ್ಪಣಿಗಳನ್ನು ಸೇರಿಸಿ.","Create government official account":"ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ ಖಾತೆ ರಚಿಸಿ","Only administrators can create authorized official accounts.":"ನಿರ್ವಾಹಕರು ಮಾತ್ರ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಖಾತೆಗಳನ್ನು ರಚಿಸಬಹುದು.","Official name":"ಅಧಿಕಾರಿಯ ಹೆಸರು","Village / office":"ಗ್ರಾಮ / ಕಚೇರಿ","Temporary password (minimum 12 characters)":"ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 12 ಅಕ್ಷರಗಳು)","Create official account":"ಅಧಿಕಾರಿ ಖಾತೆ ರಚಿಸಿ","👥 View registered citizens":"👥 ನೋಂದಾಯಿತ ನಾಗರಿಕರನ್ನು ನೋಡಿ","📄 Download complaint report":"📄 ದೂರು ವರದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    "Quick links":"ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು","Citizen registration":"ನಾಗರಿಕರ ನೋಂದಣಿ","Complaint categories":"ದೂರಿನ ವರ್ಗಗಳು","Roads & infrastructure":"ರಸ್ತೆಗಳು ಮತ್ತು ಮೂಲಸೌಕರ್ಯ","Water supply":"ನೀರಿನ ಸರಬರಾಜು","Sanitation & drainage":"ನೈರ್ಮಲ್ಯ ಮತ್ತು ಚರಂಡಿ","Making village governance more accessible, transparent and accountable.":"ಗ್ರಾಮ ಆಡಳಿತವನ್ನು ಹೆಚ್ಚು ಸುಲಭ, ಪಾರದರ್ಶಕ ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತವಾಗಿಸುವುದು.","Not an official government website":"ಇದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲ"
,
    "CITIZEN SPACE": "ನಾಗರಿಕರ ವಿಭಾಗ",
    "Good day,": "ನಮಸ್ಕಾರ,",
    "Here is the latest overview of your village concerns.": "ನಿಮ್ಮ ಗ್ರಾಮದ ಸಮಸ್ಯೆಗಳ ಇತ್ತೀಚಿನ ವಿವರಗಳು ಇಲ್ಲಿವೆ.",
    "＋ New complaint": "＋ ಹೊಸ ದೂರು",
    "Your recent complaints": "ನಿಮ್ಮ ಇತ್ತೀಚಿನ ದೂರುಗಳು",
    "Keep an eye on your submitted issues.": "ನೀವು ಸಲ್ಲಿಸಿದ ಸಮಸ್ಯೆಗಳ ಪ್ರಗತಿಯನ್ನು ಗಮನಿಸಿ.",
    "Complaint": "ದೂರು",
    "Date": "ದಿನಾಂಕ",
    "No complaints yet": "ಇನ್ನೂ ದೂರುಗಳಿಲ್ಲ",
    "When you report an issue, it will appear here.": "ನೀವು ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿದಾಗ ಅದು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",
    "Submit your first complaint": "ನಿಮ್ಮ ಮೊದಲ ದೂರನ್ನು ಸಲ್ಲಿಸಿ",
    "Recent updates": "ಇತ್ತೀಚಿನ ನವೀಕರಣಗಳು",
    "Latest activity on your account.": "ನಿಮ್ಮ ಖಾತೆಯ ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆಗಳು.",
    "Helpful tip": "ಉಪಯುಕ್ತ ಸಲಹೆ",
    "Keep your complaint reference ID safe. You will need it to track progress.": "ನಿಮ್ಮ ದೂರಿನ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಿ. ಪ್ರಗತಿ ಪರಿಶೀಲಿಸಲು ಇದು ಅಗತ್ಯ.",
    "MAKE YOUR VOICE HEARD": "ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಕೇಳಿಸಿ",
    "Report a village issue": "ಗ್ರಾಮದ ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ",
    "Share clear details so the Panchayat team can understand and review the problem.": "ಪಂಚಾಯತ್ ತಂಡವು ಸಮಸ್ಯೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡು ಪರಿಶೀಲಿಸಲು ಸ್ಪಷ್ಟ ವಿವರಗಳನ್ನು ನೀಡಿ.",
    "A picture can help.": "ಚಿತ್ರವು ಸಹಾಯ ಮಾಡಬಹುದು.",
    "If possible, upload a clear photograph of the issue.": "ಸಾಧ್ಯವಾದರೆ ಸಮಸ್ಯೆಯ ಸ್ಪಷ್ಟ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    "Complaint details": "ದೂರಿನ ವಿವರಗಳು",
    "Tell us what needs attention.": "ಗಮನ ಹರಿಸಬೇಕಾದ ವಿಷಯವನ್ನು ತಿಳಿಸಿ.",
    "Complaint title *": "ದೂರಿನ ಶೀರ್ಷಿಕೆ *",
    "e.g. Streetlight not working near the bus stop": "ಉದಾ: ಬಸ್ ನಿಲ್ದಾಣದ ಬಳಿ ಬೀದಿ ದೀಪ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ",
    "Select category": "ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ",
    "Village name *": "ಗ್ರಾಮದ ಹೆಸರು *",
    "Enter village name": "ಗ್ರಾಮದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    "Description *": "ವಿವರಣೆ *",
    "Describe the issue, when it started and how it affects residents...": "ಸಮಸ್ಯೆ, ಅದು ಯಾವಾಗ ಪ್ರಾರಂಭವಾಯಿತು ಮತ್ತು ನಿವಾಸಿಗಳ ಮೇಲೆ ಅದರ ಪರಿಣಾಮವನ್ನು ವಿವರಿಸಿ...",
    "Location and photo": "ಸ್ಥಳ ಮತ್ತು ಚಿತ್ರ",
    "Help officials identify the exact place.": "ಅಧಿಕಾರಿಗಳಿಗೆ ನಿಖರ ಸ್ಥಳವನ್ನು ಗುರುತಿಸಲು ಸಹಾಯ ಮಾಡಿ.",
    "Landmark / address": "ಗುರುತಿನ ಸ್ಥಳ / ವಿಳಾಸ",
    "Near school, main road, ward number...": "ಶಾಲೆಯ ಹತ್ತಿರ, ಮುಖ್ಯ ರಸ್ತೆ, ವಾರ್ಡ್ ಸಂಖ್ಯೆ...",
    "Latitude (optional)": "ಅಕ್ಷಾಂಶ (ಐಚ್ಛಿಕ)",
    "Longitude (optional)": "ರೇಖಾಂಶ (ಐಚ್ಛಿಕ)",
    "Upload one photo (PNG, JPG, WEBP; max 5 MB)": "ಒಂದು ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (PNG, JPG, WEBP; ಗರಿಷ್ಠ 5 MB)",
    "No file selected": "ಯಾವುದೇ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿಲ್ಲ",
    "Cancel": "ರದ್ದುಮಾಡಿ",
    "Submit complaint →": "ದೂರು ಸಲ್ಲಿಸಿ →",
    "By submitting, you confirm that the information is accurate to the best of your knowledge.": "ಸಲ್ಲಿಸುವ ಮೂಲಕ, ನಿಮ್ಮ ತಿಳುವಳಿಕೆಯ ಮಟ್ಟಿಗೆ ಮಾಹಿತಿ ಸರಿಯಾಗಿದೆ ಎಂದು ದೃಢೀಕರಿಸುತ್ತೀರಿ.",
    "YOUR RECORDS": "ನಿಮ್ಮ ದಾಖಲೆಗಳು",
    "My complaints": "ನನ್ನ ದೂರುಗಳು",
    "Search and review all the issues you have reported.": "ನೀವು ವರದಿ ಮಾಡಿದ ಎಲ್ಲಾ ಸಮಸ್ಯೆಗಳನ್ನು ಹುಡುಕಿ ಪರಿಶೀಲಿಸಿ.",
    "Search ID or title": "ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ ಅಥವಾ ಶೀರ್ಷಿಕೆ ಹುಡುಕಿ",
    "All categories": "ಎಲ್ಲಾ ವರ್ಗಗಳು",
    "All statuses": "ಎಲ್ಲಾ ಸ್ಥಿತಿಗಳು",
    "Apply filters": "ಫಿಲ್ಟರ್ ಅನ್ವಯಿಸಿ",
    "Reference ID": "ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ",
    "Issue": "ಸಮಸ್ಯೆ",
    "Submitted": "ಸಲ್ಲಿಸಲಾಗಿದೆ",
    "Details →": "ವಿವರಗಳು →",
    "No matching complaints": "ಹೊಂದಾಣಿಕೆಯ ದೂರುಗಳಿಲ್ಲ",
    "Try changing your filters or submit a new complaint.": "ಫಿಲ್ಟರ್ ಬದಲಾಯಿಸಿ ಅಥವಾ ಹೊಸ ದೂರನ್ನು ಸಲ್ಲಿಸಿ.",
    "OPERATIONS": "ಕಾರ್ಯಾಚರಣೆ",
    "Review, filter and update reported community issues.": "ವರದಿಯಾದ ಸಮುದಾಯ ಸಮಸ್ಯೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ವಿಂಗಡಿಸಿ ಮತ್ತು ನವೀಕರಿಸಿ.",
    "Search ID, title or citizen": "ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ, ಶೀರ್ಷಿಕೆ ಅಥವಾ ನಾಗರಿಕರನ್ನು ಹುಡುಕಿ",
    "Filter": "ಫಿಲ್ಟರ್",
    "Action": "ಕ್ರಮ",
    "Review": "ಪರಿಶೀಲಿಸಿ",
    "No complaints match your filters.": "ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಹೊಂದುವ ದೂರುಗಳಿಲ್ಲ.",
    "COMPLAINT DETAILS": "ದೂರಿನ ವಿವರಗಳು",
    "← Back": "← ಹಿಂತಿರುಗಿ",
    "Location": "ಸ್ಥಳ",
    "Not provided": "ನೀಡಲಾಗಿಲ್ಲ",
    "Priority": "ಆದ್ಯತೆ",
    "Last updated": "ಕೊನೆಯ ನವೀಕರಣ",
    "View location on OpenStreetMap ↗": "OpenStreetMap ನಲ್ಲಿ ಸ್ಥಳ ನೋಡಿ ↗",
    "Complaint photo": "ದೂರಿನ ಚಿತ್ರ",
    "Resolution photo": "ಪರಿಹಾರದ ಚಿತ್ರ",
    "Progress history": "ಪ್ರಗತಿಯ ಇತಿಹಾಸ",
    "PENDING OFFICIAL RECOMMENDATION": "ಅಧಿಕಾರಿಯ ಬಾಕಿ ಶಿಫಾರಸು",
    "Approval required": "ಅನುಮೋದನೆ ಅಗತ್ಯ",
    "Recommended status:": "ಶಿಫಾರಸು ಮಾಡಿದ ಸ್ಥಿತಿ:",
    "Submitted by:": "ಸಲ್ಲಿಸಿದವರು:",
    "No remarks provided.": "ಯಾವುದೇ ಟಿಪ್ಪಣಿಗಳಿಲ್ಲ.",
    "Proposed resolution evidence:": "ಪ್ರಸ್ತಾಪಿತ ಪರಿಹಾರದ ಸಾಕ್ಷ್ಯ:",
    "Approve and publish update": "ಅನುಮೋದಿಸಿ ನವೀಕರಣ ಪ್ರಕಟಿಸಿ",
    "Reject recommendation": "ಶಿಫಾರಸನ್ನು ತಿರಸ್ಕರಿಸಿ",
    "Submit recommendation for approval": "ಅನುಮೋದನೆಗಾಗಿ ಶಿಫಾರಸು ಸಲ್ಲಿಸಿ",
    "Your recommendation remains private until a higher official approves it.": "ಉನ್ನತ ಅಧಿಕಾರಿ ಅನುಮೋದಿಸುವವರೆಗೆ ನಿಮ್ಮ ಶಿಫಾರಸು ಖಾಸಗಿಯಾಗಿರುತ್ತದೆ.",
    "Update complaint": "ದೂರನ್ನು ನವೀಕರಿಸಿ",
    "Status": "ಸ್ಥಿತಿ",
    "Official remarks": "ಅಧಿಕಾರಿಯ ಟಿಪ್ಪಣಿಗಳು",
    "Add an update for the citizen...": "ನಾಗರಿಕರಿಗಾಗಿ ನವೀಕರಣ ಸೇರಿಸಿ...",
    "Resolution photo (optional)": "ಪರಿಹಾರದ ಚಿತ್ರ (ಐಚ್ಛಿಕ)",
    "Save status update": "ಸ್ಥಿತಿ ನವೀಕರಣ ಉಳಿಸಿ",
    "Assign to official": "ಅಧಿಕಾರಿಗೆ ಹಂಚಿ",
    "Choose official": "ಅಧಿಕಾರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    "Assign": "ಹಂಚಿ",
    "How was the resolution?": "ಪರಿಹಾರ ಹೇಗಿತ್ತು?",
    "Your feedback helps improve public services.": "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳನ್ನು ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    "Rating": "ಮೌಲ್ಯಮಾಪನ",
    "Choose rating": "ಮೌಲ್ಯಮಾಪನ ಆಯ್ಕೆಮಾಡಿ",
    "Comment": "ಟಿಪ್ಪಣಿ",
    "Share your experience...": "ನಿಮ್ಮ ಅನುಭವ ಹಂಚಿಕೊಳ್ಳಿ...",
    "Submit feedback": "ಪ್ರತಿಕ್ರಿಯೆ ಸಲ್ಲಿಸಿ",
    "Your feedback": "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ",
    "No comment provided.": "ಯಾವುದೇ ಟಿಪ್ಪಣಿ ನೀಡಲಾಗಿಲ್ಲ.",
    "COMMUNITY DIRECTORY": "ಸಮುದಾಯ ಪಟ್ಟಿ",
    "Registered citizens": "ನೋಂದಾಯಿತ ನಾಗರಿಕರು",
    "Citizens who have created a GramSeva account.": "ಗ್ರಾಮಸೇವಾ ಖಾತೆ ರಚಿಸಿದ ನಾಗರಿಕರು.",
    "Name": "ಹೆಸರು",
    "Email": "ಇಮೇಲ್",
    "Mobile": "ಮೊಬೈಲ್",
    "Village": "ಗ್ರಾಮ",
    "Joined": "ಸೇರಿದ ದಿನಾಂಕ",
    "← Dashboard": "← ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "No citizens registered yet.": "ಇನ್ನೂ ಯಾವುದೇ ನಾಗರಿಕರು ನೋಂದಾಯಿಸಿಲ್ಲ.",
    "STAY INFORMED": "ಮಾಹಿತಿ ತಿಳಿದುಕೊಳ್ಳಿ",
    "Updates about your complaints.": "ನಿಮ್ಮ ದೂರುಗಳ ಕುರಿತು ನವೀಕರಣಗಳು.",
    "You're all caught up": "ನೀವು ಎಲ್ಲಾ ನವೀಕರಣಗಳನ್ನು ನೋಡಿದ್ದೀರಿ",
    "New complaint updates will appear here.": "ಹೊಸ ದೂರು ನವೀಕರಣಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    "Oops, something went wrong.": "ಅಯ್ಯೋ, ಏನೋ ತಪ್ಪಾಗಿದೆ.",
    "Return home": "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ"
  };
  const translateText = (root, toKannada) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      if (!node.__gramsevaOriginal) node.__gramsevaOriginal = node.nodeValue;
      const original = node.__gramsevaOriginal;
      const trimmed = original.trim();
      if (!trimmed) return;
      const translated = translations[trimmed];
      if (toKannada && translated) {
        node.nodeValue = original.replace(trimmed, translated);
      } else if (!toKannada) {
        node.nodeValue = original;
      }
    });
    root.querySelectorAll("input[placeholder],input[title],button[aria-label],img[alt]").forEach(el => {
      ["placeholder","title","aria-label","alt"].forEach(attr => {
        if (!el.hasAttribute(attr)) return;
        const key = "data-en-" + attr;
        if (!el.hasAttribute(key)) el.setAttribute(key, el.getAttribute(attr));
        const original = el.getAttribute(key);
        el.setAttribute(attr, toKannada ? (translations[original] || original) : original);
      });
    });
  };
  const apply = lang => {
    const kannada = lang === "kn";
    document.documentElement.lang = kannada ? "kn" : "en";
    translateText(document.body, kannada);
    const button = document.getElementById("languageToggle");
    if (button) button.textContent = kannada ? "English" : "ಕನ್ನಡ";
    document.documentElement.dataset.language = lang;
    try { localStorage.setItem("gramseva-language", lang); } catch (_) {}
  };
  document.addEventListener("DOMContentLoaded", () => {
    let lang = "en";
    try { lang = localStorage.getItem("gramseva-language") || "en"; } catch (_) {}
    apply(lang);
    document.getElementById("languageToggle")?.addEventListener("click", () => {
      apply(document.documentElement.dataset.language === "kn" ? "en" : "kn");
    });
    const observer = new MutationObserver(() => {
      if (document.documentElement.dataset.language === "kn") translateText(document.body, true);
    });
    observer.observe(document.body, {childList:true,subtree:true});
  });
})();