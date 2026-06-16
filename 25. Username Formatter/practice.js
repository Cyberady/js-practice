let original = "    aDiTyA    "

original = original.trim().charAt(0).toUpperCase() + original.trim().slice(1).toLowerCase()

console.log(original)