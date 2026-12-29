export default {
	property: "Gender Values",
	getGendersFromTable(){
		const genders = GetGender.data;
		return genders.map(g => ({ 
		label: g.gender,
		value: g.gender}))
	}
}
