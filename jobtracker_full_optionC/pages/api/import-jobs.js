
// Optional API endpoint if you want server-side importing. Currently unused; client imports directly to Firestore.
export default function handler(req,res){
  res.status(200).json({ok:true, message: 'This demo imports from client-side directly.'});
}
