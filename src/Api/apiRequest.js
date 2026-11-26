
const apiRequest = async (url = "", optionObj = null) => {
    try {
        const response = await fetch(url, optionObj);

        if (!response.ok) {
            throw Error("Reload App");
        }

        if (response.status === 204) {
            return null;
        }

        return null;
    }
    catch (err) {
        return err.message;
    }
};

export default apiRequest;