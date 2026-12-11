export default () => {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();

  // This endpoint only returns the public client configuration.
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url || '') ||
      !/^sb_publishable_[A-Za-z0-9_-]+$/.test(key || '')) {
    return Response.json({error:'Configuração da biblioteca indisponível.'}, {status:503});
  }
  return Response.json({url,key}, {headers:{'Cache-Control':'no-store'}});
};
