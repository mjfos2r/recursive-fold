// Use the very same pure functions as the offline viewer.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
export const script=id=>html.split('<script id="'+id+'">')[1].split('</script>')[0];
export const {Fold,scene}=runInNewContext(script('model')+'\n'+script('scene')+'\n;({Fold,scene})');
