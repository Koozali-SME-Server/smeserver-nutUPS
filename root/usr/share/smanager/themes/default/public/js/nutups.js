$(document).ready(function() {
    function toggleUPSClasses() {
        var selectedOption = $('#Nutmode_select').val();
		var upsModelElem = $('#UPS_Model_select');
		var upsModelValue = upsModelElem.length ? upsModelElem.val().toLowerCase() : '';
        $('.masterups').toggle(selectedOption === 'netserver' || selectedOption === 'standalone'); // Show/Hide masterups based on Net Server or Standalone
        $('.secondaryups').toggle(selectedOption === 'netserver' ); // Show/Hide Secondary logins for net server
        $('.slaveups').toggle(selectedOption === 'netclient'); // Show/Hide slaveups based on Net Client
        $('.generics').toggle(selectedOption !== 'netclient' && upsModelValue === 'genericups' );

        // Enable/Disable inputs based on the selected option
        $('.masterups input').prop('disabled', !(selectedOption === 'netserver' || selectedOption === 'standalone')); 
        $('.slaveups input').prop('disabled', selectedOption !== 'netclient'); 
        $('.generics input').prop('disabled', selectedOption === 'netclient');
    }

    function toggleGenerics() {
		var upsModelElem = $('#UPS_Model_select');
		var upsModelValue = upsModelElem.length ? upsModelElem.val().toLowerCase() : '';
        var isGenericUps = upsModelValue === 'genericups'; // Check if it's 'genericups'

        // Show/Hide generics section and enable/disable inputs
        $('.generics').toggle(isGenericUps); 
        $('.generics input').prop('disabled', !isGenericUps); // Enable/Disable inputs based on the value
    }

    // Event listener for the selections
    $('#Nutmode_select').change(toggleUPSClasses);
    $('#UPS_Model_select').change(toggleGenerics); // Listen for changes in the UPS_Model dropdown

    // Set the initial state based on current selections
    toggleGenerics();
    toggleUPSClasses();
});