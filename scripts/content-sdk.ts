import {config as configEnv} from 'dotenv'
configEnv({path: '../.env'})
// Clone from: https://github.com/agility/agility-cms-management-sdk-typescript.git
import * as mgmtApi from '../../agility-cms-management-sdk-typescript/src/index' //"@agility/management-sdk"

const CMS_API_TOKEN = process.env.CMS_API_TOKEN || ''
const AGILITY_GUID = process.env.AGILITY_GUID || ''
const AGILITY_LOCALES = process.env.AGILITY_LOCALES || 'en-ca'

async function run (token: string) {
	// Initialize the Options Class with your authentication token
	const options = new mgmtApi.Options()
	options.token = token // Use the token obtained from authentication

	// Initialize the APIClient Class
	const apiClient = new mgmtApi.ApiClient(options)

	// Now you can make authenticated requests
	const contentItem = await apiClient.contentMethods.getContentItem(2, AGILITY_GUID, AGILITY_LOCALES)
	console.log(JSON.stringify(contentItem))
}

run(CMS_API_TOKEN).catch((err: any) => {
	console.error(err?.stack || err?.message || 'An error occurred')
	process.exit(1)
})
