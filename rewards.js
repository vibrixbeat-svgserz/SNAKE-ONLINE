import {db} from './db.js';
// Run once per minute. Unique constraints make repeated executions safe.
export function processFinishedSeasons(){
 const now=new Date().toISOString();
 const seasons=db.prepare("SELECT * FROM seasons WHERE status='active' AND ends_at<=?").all(now);
 const grant=db.transaction(season=>{
   const winners=db.prepare('SELECT player_id,score FROM season_scores WHERE season_id=? ORDER BY score DESC, player_id ASC LIMIT 10').all(season.id);
   const skins=['mythic_champion','legendary_runnerup','epic_third','rare_top10'];
   winners.forEach((w,i)=>{
     const place=i+1, skin=place===1?skins[0]:place===2?skins[1]:place===3?skins[2]:skins[3];
     const already=db.prepare('SELECT 1 FROM reward_claims WHERE season_id=? AND player_id=?').get(season.id,w.player_id);
     if(!already){
       db.prepare('INSERT INTO reward_claims(season_id,player_id,place,skin_id) VALUES(?,?,?,?)').run(season.id,w.player_id,place,skin);
       db.prepare('INSERT OR IGNORE INTO inventory(player_id,skin_id,source,season_id) VALUES(?,?,?,?)').run(w.player_id,skin,'season',season.id);
     }
   });
   db.prepare("UPDATE seasons SET status='finished' WHERE id=?").run(season.id);
 });
 seasons.forEach(s=>grant(s));
}
