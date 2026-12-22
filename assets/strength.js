export const skill=level=>Math.round((level-1)*20/9)
export function searchLimit(level){
 const depth=[2,3,4,5,6,7,8,10,12,15][level-1]
 return 'go depth '+depth+' movetime '+(100+level*115)
}
