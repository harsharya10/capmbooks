const cds = require('@sap/cds');
const { Books } = cds.entities;

module.exports = srv => {

    const db = cds.db;      // This will provide all the queries SELECT,INSERT

    //READ : SELECT
    //CREATE : INSERT
    //UPDATE : UPDATE
    //DELETE : DELETE

    //Read
    // srv.on('READ', 'BooksSet', async (req, resp) => {
    //     results = [],

    //         results = await db.run([
    //             SELECT.from(Books)//.where({ ID: req.data.ID })
    //         ]);
    //     return results;
    // });

    //Before Handler
    srv.before('CREATE', 'BooksSet', async (req) => {
        if (req.data.price < 0) 
            return req.error(400, 'Price cannot be negative');
        
    });

    //Create
    srv.on('CREATE', 'BooksSet', async (req, resp) => {
        results = [],

            results = await db.run([
                INSERT.into(Books).entries(req.data)
            ])
                .then((resolve, reject) => {
                    if (resolve)
                        return req.data;
                    else
                        return req.error(400, 'Failed to create');
                })
                .catch(err => {
                    return req.error(500, 'Server down, Try after sometime' + err.toString());
                })
        return results;
    });

    //After Handler
    srv.after('UPDATE', 'BooksSet', (data) => {
        console.log(`Books Update : ${data.ID}`);
    });

    //UPDATE
    srv.on('UPDATE', 'BooksSet', async (req, resp) => {
        results = [],

            results = await db.run([
                UPDATE(Books).set(req.data).where({ ID: req.data.ID })
            ])
                .then((resolve, reject) => {
                    if (resolve)
                        return req.data;
                    else
                        return req.error(400, 'Failed to Update');
                })
                .catch(err => {
                    return req.error(500, 'Server down, Try after sometime' + err.toString());
                })
        return results;
    });

    //DELETE
    srv.on('DELETE', 'BooksSet', async req => {
        results = [];
        return results = await db.run([
            DELETE.from(Books).where({ID: req.data.ID })
        ]);
    })

}