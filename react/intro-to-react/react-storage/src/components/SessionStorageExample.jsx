const SesssionStorageExample = () => {
    // Set the item into sesssionStorage
    // sesssionStorage.setItem('username', 'Paul')
    // Retrieve the item from sesssionStorage
    const username = sesssionStorage.getItem('nonExistentKey')
    console.log(username)

    // As you can see, if you give a key that is invalid, sesssionStorage will ruturn null.

    return <p>Username: {username}</p>
}

export default SesssionStorageExample