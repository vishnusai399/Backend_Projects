const shortid=require('shortid')
const URL=require('../models/url')

async function handleGenerateNewUrl(req,res){
    const body=req.body
    if(!body.url) return res.status(400).json({message:'url is required'})
    const shortId=shortid()
    await URL.create({
        shortId:shortId,
        redirectUrl:body.url,
        visitHistory:[]

    })
    return res.json({shortId})
}

async function handleGetUrl(req, res) {
  const shortId = req.params.shortId;
  console.log('Looking for shortId:', shortId);

  const entry = await URL.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } },
    { new: true }
  );

  console.log('Request path:', req.path);
    console.log('Params:', req.params);


  if (!entry) return res.status(404).json({ message: 'short url not found' });
  return res.redirect(entry.redirectUrl);
}

async function handleGetAnalytics(req,res){
  const shortId=req.params.shortId
  const result=await URL.findOne({shortId})
  return res.json({totalClicks:result.visitHistory.length,analytics:result.visitHistory})

  
}

module.exports={handleGenerateNewUrl,handleGetUrl,handleGetAnalytics}