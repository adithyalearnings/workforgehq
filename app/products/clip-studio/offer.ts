export const offer = {
 name:'AI Clip Studio',
 price:199,
 currency:'USD',
 includes:[
  'One private Cloudflare-based editor deployment',
  'Resumable MP4 uploads and timestamped transcription',
  'Claude-powered clip recommendations with supported AI credentials',
  'Clip review, approval and two captioned vertical export styles',
  'Seven-day source retention and deployment handover',
 ],
 requirements:['Your own Cloudflare account with an eligible plan','Supported Claude API credentials and available API usage, if AI analysis is required','A compatible MP4 with spoken audio'],
} as const;
export function checkoutLink(value:string|undefined){
 if(!value)return null;
 try{
  const u=new URL(value);
  return u.protocol==='https:'&&u.hostname==='buy.stripe.com'&&!u.username&&!u.password&&!u.port&&u.pathname.length>1?u.href:null;
 }catch{return null}
}
