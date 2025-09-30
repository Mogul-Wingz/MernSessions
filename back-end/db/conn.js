const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = process.env.ATLAS_URI;

let _db;

module.exports = {
    connectToServer: function (callback) {
        console.log("Attempting to connect");
        const client = new MongoClient(uri, {
            serverApi: {
                version: ServerApiVersion.v1,
                strict: true,
                deprecationErrors: true,
            }
        });

        async function run() {
            try {
                await client.connect();
                _db = client.db();
                await client.db("admin").command({ ping: 1 });
                console.log("Pinged your deployment. You successfully connected to MongoDB!");
                _db = client.db("employees");
                console.log("Successfully connected to employees database");
            } finally {
                // If you want to close the client after connecting, uncomment below:
                // console.log("Closing the client");
                // await client.close();
            }
        }
    run().catch(console.dir);
    },

    getDb: function () {
        return _db;
    }
};