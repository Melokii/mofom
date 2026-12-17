const binary_number = {
    btn: document.getElementById('binary_number_btn'),
    tol: document.getElementById('binary_number_tool'),
    clr: document.getElementById('clr_bn')
}
const ascii_string = {
    btn: document.getElementById('ascii_string_btn'),
    tol: document.getElementById('ascii_string_tool'),
    clr: document.getElementById('clr_as')
}
const wheel_msg_dec = {
    btn: document.getElementById('wheel_msg_dec_btn'),
    tol: document.getElementById('wheel_msg_tool'),
    clr: document.getElementById('clr_wm')
}

const binary_to_number = (bin) => bin.trim().split(' ').map((i) => Number(`0b${i}`)).join(' ')
const number_to_bin = (num) => num.trim().split(' ').map((i) => parseInt(i).toString(2)).join(' ')

const ascii_to_string = (ascii_array) => ascii_array.trim().split(' ').map((i) => String.fromCharCode(i)).join('')
const string_to_ascii = (str) => str.trim().split('').map((i) => i.charCodeAt()).join(' ')

/**
 * 
 * @param {string} inner_letter 
 * @param {string} outer_letter 
 * @param {String} undecrypted_str 
 * @param {*} revert 
 */
function caesar_wheel_msg(inner_letter, outer_letter, undecrypted_str, revert) {
    inner_letter = inner_letter.toUpperCase()
    outer_letter = outer_letter.toUpperCase()
    undecrypted_str = undecrypted_str.toUpperCase()

    let i_l = inner_letter.charCodeAt()
    let o_l = outer_letter.charCodeAt()
    let offset = (revert ? ( i_l - o_l) : (o_l - i_l))
    const decrypted_str = undecrypted_str.split('').map((i) => {
        if (i == ' ') return ' '
        let pre_dec = (i.charCodeAt()) + offset
        let final_letter = (pre_dec < 65 ? 91 - (65 - pre_dec) : pre_dec)
        return String.fromCharCode(final_letter)
    }).join('')
    return decrypted_str
}

const get_first_element_by_classname = (where, classname) => Array.from(where.getElementsByClassName(classname))[0]

binary_number.btn.addEventListener('click', () => {
    const input = get_first_element_by_classname(binary_number.tol, 'tool_input').value
    const output = get_first_element_by_classname(binary_number.tol, 'tool_output')
    console.log(input)
    if(!input) {
        output.textContent = 'Enter something'
        return
    } else if (!(/^(?=.*[0-9])[0-9 ]+$/).test(input)) {
        output.textContent = 'Numbers and spaces only, at least one number'
        return
    }
console.log((/^[0-9 ]+$/).test(input))
    const isReverse = get_first_element_by_classname(binary_number.tol, 'revert_translate').checked
    
    console.log(isReverse)
    if (isReverse) {
        output.textContent = number_to_bin(input)
    } else {
        if ((/^[01 ]+$/).test(input)) {
            output.textContent = binary_to_number(input)
        } else {
            output.textContent = 'invalid binary number'
        }
    }
})
binary_number.clr.onclick = () => {
    get_first_element_by_classname(binary_number.tol, 'tool_input').value = ''
    get_first_element_by_classname(binary_number.tol, 'tool_output').value = ''
}
ascii_string.clr.onclick = () => {
    get_first_element_by_classname(ascii_string.tol, 'tool_input').value = ''
    get_first_element_by_classname(ascii_string.tol, 'tool_output').value = ''
}
wheel_msg_dec.clr.onclick = () => {
    get_first_element_by_classname(wheel_msg_dec.tol, 'tool_input').value = ''
    get_first_element_by_classname(wheel_msg_dec.tol, 'tool_output').value = ''
}

ascii_string.btn.addEventListener('click', () => {
    const input = get_first_element_by_classname(ascii_string.tol, 'tool_input').value
    const output = get_first_element_by_classname(ascii_string.tol, 'tool_output')
    const isReverse = get_first_element_by_classname(ascii_string.tol, 'revert_translate').checked
    if (!input) return
    
    if (isReverse){
        output.textContent = string_to_ascii(input)
    } else {
        if (!(/^(?=.*[0-9])[0-9 ]+$/).test(input)) {
            output.textContent ='Numbers and spaces only, at least one number'
            return
        }
        output.textContent = ascii_to_string(input)
    }
})

wheel_msg_dec.btn.addEventListener('click', () => {
    const input_inn = get_first_element_by_classname(wheel_msg_dec.tol, 'tool_input_inn').value
    const input_otr = get_first_element_by_classname(wheel_msg_dec.tol, 'tool_input_otr').value
    const input_sentence = get_first_element_by_classname(wheel_msg_dec.tol, 'tool_input').value
    const output = get_first_element_by_classname(wheel_msg_dec.tol, 'tool_output')
    const isReverse = get_first_element_by_classname(wheel_msg_dec.tol, 'revert_translate').checked
    if (
        !input_sentence || 
        (!input_inn || input_inn.length > 1) || 
        (!input_otr || input_otr.length > 1)
    ) {
        console.warn('umum')
        return
    }

    output.textContent = caesar_wheel_msg(input_inn, input_otr, input_sentence, isReverse)
})