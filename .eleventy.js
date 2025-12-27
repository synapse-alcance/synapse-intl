module.exports = (config) => {
	config.addPassThroughCopy({
		"src/static/css" : "/css",
		"src/static/img" : "/img",
		"src/static/js" : "/js"
	});
	return {
		dir: {
			input: 'src',
			output: 'dist',
		},
	};
};