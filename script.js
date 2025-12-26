document.addEventListener('DOMContentLoaded', () => {
    const inputValue = document.getElementById('inputValue');
    const inputUnit = document.getElementById('input-Unit');
    const outputValue = document.getElementById('outputValue');
    const outputUnit = document.getElementById('output-Unit');
    const convertBtn = document.getElementById('convert-Btn');
    function convert(){
        const temp = parseFloat(inputValue.value);

        const fromUnit = inputUnit.value;
        const toUnit = outputUnit.value;
        let result;

        if (fromUnit === toUnit) {
            result = temp;
        } else if (fromUnit === 'c') {
            if (toUnit === 'f') {
                result = (temp * 9/5) + 32;
            } else if (toUnit === 'k') {
                result = temp + 273.15;
            }
        } else if (fromUnit === 'f') {
            if (toUnit === 'c') {
                result = (temp - 32) * 5/9;
            } else if (toUnit === 'k') {
                result = (temp - 32) * 5/9 + 273.15;
            }
        } else if (fromUnit === 'k') {
            if (toUnit === 'c') {
                result = temp - 273.15;
            } else if (toUnit === 'f') {
                result = (temp - 273.15) * 9/5 + 32;
            }
        }
        outputValue.value = result.toFixed(2);
    }

    convertBtn.addEventListener('click', convert);
});