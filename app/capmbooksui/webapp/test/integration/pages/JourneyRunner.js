sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"capmbooksui/test/integration/pages/BooksSetList",
	"capmbooksui/test/integration/pages/BooksSetObjectPage"
], function (JourneyRunner, BooksSetList, BooksSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('capmbooksui') + '/test/flpSandbox.html#capmbooksui-tile',
        pages: {
			onTheBooksSetList: BooksSetList,
			onTheBooksSetObjectPage: BooksSetObjectPage
        },
        async: true
    });

    return runner;
});

