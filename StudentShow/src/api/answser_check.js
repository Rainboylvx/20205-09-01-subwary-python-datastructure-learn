// 对答案进行自动审核
// return 返回值
/**
 * 
 * 
 * 
 * {
 *  score: number ,分值
 * }
 *  */

export const answerCheck = (group,stage,answerDataJsonString) => {
  let return_val = {code:0}
  console.log('answerCheck: 答案:', answerDataJsonString)
  let answerJson  = JSON.parse(answerDataJsonString)
  if( stage === 1 ) {
    // 对答案进行自动审核
    console.log(group,'answerCheck: 答案:', answerDataJsonString) 
    if( group == 'group1') {
      return_val.score += answerJson.score
    }
    else if ( group == 'group2') {

    }
    else if ( group == 'group3') {

    }
    else if ( group == 'group4') {
    }
    
  }
  else if( stage === 2 ) {
    // 对答案进行自动审核
    console.log('answerCheck: 答案:', answerDataJsonString)
  }
  else if( stage === 3 ) {
    // 对答案进行自动审核
    console.log('answerCheck: 答案:', answerDataJsonString)
  }

  return return_val
}