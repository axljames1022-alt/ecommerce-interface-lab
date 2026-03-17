function generateIDs(count) {
    let ids = [];

    for (let i = 0; i < count; i++) {
        if (i === 5) continue; // skip number 5
        ids.push(ID-${i});
    }

    return ids;
}

console.log(generateIDs(7));