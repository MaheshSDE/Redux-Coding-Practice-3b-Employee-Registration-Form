In this project, let's build a **Employee Registration** by applying the
concepts we have learned till now.

### Refer to the image below:

<br/>
<div style="text-align: center;">
    <img src="https://res.cloudinary.com/dpvbaiyus/image/upload/v1718605468/Employee-Registration_ryorwd.gif" alt="Employee-Registration" style="max-width:95%;box-shadow:0 2.8px 2.2px rgba(0, 0, 0, 0.12)">
</div>
<br/>

### Design Files

<details>
<summary>Click to view</summary>

- [Medium (Size >= 768px), Large (Size >= 992px) and Extra Large (Size >= 1200px)](https://res.cloudinary.com/dpvbaiyus/image/upload/v1719208222/employeeregistration_dkkrvm.png)
- [Medium (Size >= 768px), Large (Size >= 992px) and Extra Large (Size >= 1200px)](https://res.cloudinary.com/dpvbaiyus/image/upload/v1719208223/employeeregistration2_pfsxo6.png)

</details>

### Set Up Instructions

<details>
<summary>Click to view</summary>

- Download dependencies by running `npm install`
- Start up the app using `npm run dev`
</details>

### Completion Instructions

<details>
<summary>Functionality to be added</summary>
<br/>

The app must have the following functionalities

- User should enter their name, email, phone number, password, and repeat
  password.
- If any field is left empty and the user attempts to submit the form, a
  **required** warning should be displayed.
- Password and repeat password fields must match for registration. Checkbox
  should be selected.
- When user clicks register button, an alert should confirm successful
  registration.
- After clicking OK, the form should display user details: name, email, and
  phone number.

</details>

<details>
<summary>Implementation Files</summary>
<br/>

Use these files to complete the implementation:

- `src/components/EmployeeTypes/index.jsx`
- `src/components/EmployeeTypes/index.css`
- `src/main.jsx`
- `src/actions/employeeActions.js`
- `src/reducers/employeeReducer.js`
- `src/App.jsx`
</details>

### Quick Tips

<details>
<summary>Click to view</summary>
<br>

- You can use the below cursor CSS property for buttons to set the type of mouse
  cursor, to show when the mouse pointer is over an element,

  ```
    cursor: pointer;
  ```

  <br/>
   <img src="https://assets.ccbp.in/frontend/content/react-js/cursor-pointer-img.png" alt="cursor pointer" style="width:100px" />

- **Heading and Subheading**: Ensure the main heading is **Employee Registration
  Form** and the subheading is **Sign Up**.
- **Input Fields and Buttons**: Verify that all input fields have correct
  placeholders (**Your Name**, **Your Email**, **Your Number**, **Repeat your
  password**) and the register button is labeled **Register**.
- **Logos and Images**: Confirm that all logos (user logo, email logo, number
  logo, repeat password logo) have appropriate alt text. Also, ensure the main
  page image has an alt text attribute set to **registration**.

- Use the **required** attribute to display the warning.

</details>

### Resources

<details>
<summary>Image URLs</summary>

- [https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520649/userlogo2_cgisr2.jpg](https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520649/userlogo2_cgisr2.jpg)
  alt should be **user logo**
- [https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520298/email_x6ri7j.jpg](https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520298/email_x6ri7j.jpg)
  alt should be **email logo**
- [https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520650/number2_vrkc6n.png](https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520650/number2_vrkc6n.png)
  alt should be **number logo**
- [https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520649/password2_tddpzo.webp](https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520649/password2_tddpzo.webp)
  alt should be **password logo**
- [https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520720/key2_gbzwoo.png](https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520720/key2_gbzwoo.png)
  alt should be **repeat password logo**
- [https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520961/registration_zbumte.jpg](https://res.cloudinary.com/dpvbaiyus/image/upload/v1718520961/registration_zbumte.jpg)
  alt should be **registration**
- [https://res.cloudinary.com/dpvbaiyus/image/upload/v1718601335/Employee-detail_fxrj5x.webp](https://res.cloudinary.com/dpvbaiyus/image/upload/v1718601335/Employee-detail_fxrj5x.webp)
  Employee details **background image**

</details>

<details>
<summary>Colors</summary>

<br/>

<div style="background-color: #ffffff ; width: 150px; padding: 10px; color: black">Hex: #ffffff</div>
<div style="background-color: #0000ff ; width: 150px; padding: 10px; color: white">Hex: #0000ff</div>
<div style="background-color:#00008b ; width: 150px; padding: 10px; color: white">Hex:#00008b</div>

</details>

<details>
<summary>Font-families</summary>

- Roboto

</details>

> ### _Things to Keep in Mind_
>
> - All components you implement should go in the `src/components` directory.
> - Don't change the component folder names as those are the files being
>   imported into the tests.
> - **Do not remove the pre-filled code**
> - Want to quickly review some of the concepts you’ve been learning? Take a
>   look at the Cheat Sheets.
