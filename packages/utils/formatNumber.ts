export function formatNumber(
  number: number,
  longFormat: boolean = true,
  fractionDigits: number = 2,
) {
  if (isNaN(number) || number == 0) {
    return {
      formattedNumber: 0,
      format: "",
    };
  }

  let formattedNumber;
  let format;

  if (number < 1000) {
    formattedNumber = number.toFixed(fractionDigits);
    format = "";
  } else if (number < 100000) {
    formattedNumber = (number / 1000).toFixed(fractionDigits);
    format = longFormat ? "Thousand" : "K";
  } else if (number < 10000000) {
    formattedNumber = (number / 100000).toFixed(fractionDigits);
    format = longFormat ? "Lakh" : "L";
  } else {
    formattedNumber = (number / 10000000).toFixed(fractionDigits);
    format = longFormat ? "Crore" : "Cr";
  }

  return {
    formattedNumber,
    format,
  };
}

export const convertToNumber = (stringNum: string): number => {
  return Number(stringNum.replace(/[₹,]/g, ""));
};

export const currencyFormat = (
  amount: number | bigint,
  options?: Intl.NumberFormatOptions,
) => {
  return new Intl.NumberFormat("en-IN", options).format(amount);
};
export function inWords(num: number): string {
  const greaterThanOneLakh = num > 199999;
  const greaterThanOneCrore = num > 19999999;
  const lakhWord = greaterThanOneLakh ? 'lakhs ' : 'lakh ';
  const croreWord = greaterThanOneCrore ? 'crores ' : 'crore ';

  const a: string[] = [
    '',
    'one ',
    'two ',
    'three ',
    'four ',
    'five ',
    'six ',
    'seven ',
    'eight ',
    'nine ',
    'ten ',
    'eleven ',
    'twelve ',
    'thirteen ',
    'fourteen ',
    'fifteen ',
    'sixteen ',
    'seventeen ',
    'eighteen ',
    'nineteen ',
  ];
  const b: string[] = [
    '',
    '',
    'twenty',
    'thirty',
    'forty',
    'fifty',
    'sixty',
    'seventy',
    'eighty',
    'ninety',
  ];

  if (num.toString().length > 11) return '';

  // Handle thousand crore
  if (num >= 10000000000) {
    const thousandCroreDigits = Math.floor(num / 10000000000);
    const remaining = num % 10000000000;
    if (thousandCroreDigits < 20) {
      return (a[thousandCroreDigits] ?? '').trim() + ' thousand crore ' + (remaining > 0 ? inWords(remaining) : '');
    } else {
      const tens = Math.floor(thousandCroreDigits / 10);
      const ones = thousandCroreDigits % 10;
      return (b[tens] + (ones > 0 ? ' ' + a[ones] : '')).trim() + ' thousand crore ' + (remaining > 0 ? inWords(remaining) : '');
    }
  }

  // Format numbers from 100-999 crore as "one hundred and twenty three crores" instead of "one hundred crore twenty three crores"
  if (num >= 1000000000) {
    const croreCount = Math.floor(num / 10000000);
    const remaining = num % 10000000;

    let croreStr = '';

    // Handle hundreds digit for crores
    const hundreds = Math.floor(croreCount / 100);
    if (hundreds > 0) {
      croreStr += (a[hundreds] ?? '').trim() + ' hundred ';
      // Add "and" if there are tens/ones digits
      if (croreCount % 100 > 0) {
        croreStr += 'and ';
      }
    }

    // Handle tens and ones digits for crores
    const tensOnes = croreCount % 100;
    if (tensOnes > 0) {
      if (tensOnes < 20) {
        croreStr += (a[tensOnes] ?? '').trim() + ' ';
      } else {
        const tens = Math.floor(tensOnes / 10);
        const ones = tensOnes % 10;
        croreStr += (b[tens] ?? '').trim() + (ones > 0 ? ' ' + (a[ones] ?? '').trim() : '') + ' ';
      }
    }

    croreStr += croreWord;

    return croreStr + (remaining > 0 ? inWords(remaining) : '');
  }

  const n: RegExpMatchArray | null = ('000000000' + num)
    .substr(-9)
    .match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
  if (!n) return '';

  let str = '';
  str +=
    n[1] != '00'
      ? (a[Number(n[1])] || b[Number(n[1]?.[0])] + ' ' + a[Number(n[1]?.[1])]) +
      croreWord
      : '';
  str +=
    n[2] != '00'
      ? (a[Number(n[2])] || b[Number(n[2]?.[0])] + ' ' + a[Number(n[2]?.[1])]) +
      lakhWord
      : '';
  str +=
    n[3] != '00'
      ? (a[Number(n[3])] || b[Number(n[3]?.[0])] + ' ' + a[Number(n[3]?.[1])]) +
      'thousand '
      : '';
  str +=
    n[4] != '0'
      ? (a[Number(n[4])] || b[Number(n[4]?.[0])] + ' ' + a[Number(n[4]?.[1])]) +
      'hundred '
      : '';
  const seperator = str != '' ? 'and ' : '';
  str +=
    n[5] != '00'
      ? seperator +
      (a[Number(n[5])] || b[Number(n[5]?.[0])] + ' ' + a[Number(n[5]?.[1])])
      : '';

  return str.trim();
}