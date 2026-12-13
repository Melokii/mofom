/**
 * 
 * @param {Array} p1 [x, y]
 * @param {Array} p2 [x, y]
 * @param {Array} p3 [x, y]
 * @returns 
 */
function cross(p1, p2, p3) {
    // console.log('CROSS IN PROGRESS: ', p1, p2, p3)
    return (p2[0] - p1[0]) * (p3[1] - p1[1]) - (p2[1] - p1[1]) * (p3[0] - p1[0])
}

/**
 * 
 * @param {Array} a [xa1, ya1]
 * @param {Array} b [xa2, ya2]
 * @param {Array} c [xb1, yb1]
 * @param {Array} d [xb2, yb2]
 */
function is_line_cross(a, b, c, d) {
    if(!a || !b || !c || !d) return
    if (
        cross(a, b, c) * cross(a, b, d) <= 0 &&
        cross(c, d, a) * cross(c, d, b) <= 0
    ) {return true} else {return false}
}

/**
 * 
 * @param {Array} p - a point 
 * @param {Array} area - an array of points of a closed area
 * @returns {Boolean}
 */
function cauculate(p, area){
    // let maximum_y_in_area = area[0][1];
    let maximum_y_in_area = Infinity;
    // for(let i = 0; i < area.length; i++) {
    //     if(area[i][1] > maximum_y_in_area) {
    //         maximum_y_in_area = area[i][1]
    //     }
    // }
    const user_line = {
        p1: p,
        p2: [p[0], maximum_y_in_area]
    }
    // console.log(user_line)
    // console.log(p, area, maximum_y_in_area, user_line)
    let crosses = area.filter((value, index) => is_line_cross(
        user_line.p1, 
        user_line.p2, 
        value, 
        area[index+1]
    )).length;
    
    // if (crosses % 2 == 0) {
    //     return false
    // } else {
    //     return true
    // }
    return !(crosses % 2 == 0)
}

export default cauculate