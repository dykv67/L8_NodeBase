const collator = new Intl.Collator(['ru', 'en'], { sensitivity: 'base' });

function sortStrings(strings) {
  const withKeys = strings.map((value) => ({
    value,
    key: value.replace(/\s/gu, ''),
  }));

  return withKeys
    .sort((left, right) => collator.compare(left.key, right.key))
    .map(({ value }) => value);
}

module.exports = { sortStrings };
