PRINCE GULLY CRICKET — CLOUDFLARE STARTER

इस पैकेज में वेबसाइट का शुरुआती frontend, Cloudflare Worker API और D1 schema है।

आपका D1 Database ID wrangler.toml में पहले से डाला गया है:
5b80bcff-c9aa-4c83-acfd-3aee50d67e65

जरूरी सेटअप:
1) Cloudflare D1 database prince-gully-cricket खोलें > Console में schema.sql का पूरा SQL paste करके Execute करें। अगर पहले execute कर चुके हैं, तो tables के लिए दोबारा चलाना सामान्यतः सुरक्षित है।
2) Worker project को wrangler deploy से deploy करें (CLI/Cloudflare-supported deployment workflow जरूरी है)।
3) Worker में D1 binding जोड़ें: Variable name DB, resource में आपका prince-gully-cricket database चुनें।
4) Static assets directory public है; इसे Worker assets के रूप में deploy करें।
5) /api/health खोलकर connection जाँचें।

ध्यान दें: यह STARTER package है, पूरी production-ready auction website नहीं। इसमें अभी secure admin login, owner login/session, approval dashboard, live bidding, sold/unsold controls और scorecard लागू नहीं हैं। अभी वास्तविक पैसे/auction के लिए इस्तेमाल न करें। Admin/add-player endpoint भी बिना authentication के है—इसे public deploy पर इस्तेमाल न करें। पहले authentication और authorization जोड़ना जरूरी है।
