// Libraries
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
// Constants
import styles from './styles';
import { responsiveHeight, responsiveWidth, responsiveFontSize } from 'react-native-responsive-dimensions'

// Helpers
// Components
const TermAndServiceScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.scrollViewContainer} >
      <View style={styles.container}>
        <View>
          <Text style={[styles.header, { padding: 20 }]}>
            Web Application Terms Of Use
          </Text>
          <Text style={styles.parag}>
            This Application operates as an online marketplace to enable Users to post Jobs, and Transport Providers to quote for these Jobs, with a view to entering into a Transaction.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            INFORMATION WHICH WE ARE REQUIRED TO GIVE YOU
          </Text>
          <Text style={styles.parag}>
            This Application is operated by Techmap Limited ("we" or "us"), a company which is registered in England and Wales under company number 12421880. Our registered office is at Spitalfields House, Stirling Way, Borehamwood, England, WD6 2FX. Our email address is hello@winchit.co
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            Part A (the "General Conditions") and Part B (the "Supplemental Conditions") of these terms and conditions (together with the documents referred to within) set out the terms and conditions on which we will provide our services to you.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            The Conditions (as defined below) apply to the access to and use of the Application, and to any correspondence by e-mail between you and us. Please read these terms carefully before using the Application. Using the Application indicates that you accept the General Conditions. If you do not accept the General Conditions, you will not be able to use the Application.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            We may revise the Conditions at any time by updating this posting. You should check the Application from time to time to review the current version of the Conditions because they are binding on you. Certain provisions in the Conditions may be superseded by expressly designated legal notices located on particular pages of the Application.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            Any rights not expressly granted in these terms are reserved.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2.5), }]}>
            PART A
          </Text>
          <Text style={[styles.header, { fontSize: responsiveFontSize(3), }]}>
            GENERAL CONDITIONS
          </Text>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            1. DEFINITIONS
          </Text>
          <Text style={styles.parag}>
            Transport Provider means a Member who has submitted a quotation in respect of a Job;
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            "Conditions" means all conditions applicable to a person accessing the Application in connection with use of the Application (i.e. for a mere visitor, the General Conditions alone, and for a Member, the General Conditions and the Supplementary Conditions);
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            "User" means a Member who has posted a Job on the Application;
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            "Job" means the transportation request posted by the User on the Application;
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            "Member" means a person who has Registered (and "Membership" means the status of being a Member);
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            "Registration"" or "Register" means setting up a membership account having agreed to the Conditions;
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            "Application" means the WINCHIT mobile software application; and
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            "Transaction" means the agreement entered into between a Transport Provider and a User for the performance of a Jo
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            2. ACCESS
          </Text>
          <Text style={styles.parag}>
            1.Whilst we endeavor to ensure that the Application is available 24 hours a day, we shall not be liable if, for any reason, the Application is unavailable at any time or for any period.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.Access to the Application may be suspended temporarily and without notice in the case of a system failure, maintenance or repair or for any reasons beyond our control.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            3. CONTENT
          </Text>
          <Text style={styles.parag}>
            1.Whilst we endeavor to ensure that the information on the Application is correct, we do not warrant the accuracy or completeness of the material on the Application. We may make changes to the material on the Application at any time and without notice. The material on the Application may be out of date, and we make no commitment to update such material.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.The contents of the Application are provided "as is", and we provide no warranties in respect of such contents.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.You are prohibited from posting or transmitting to or from the Application any material:
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            1.that is threatening, defamatory, obscene, indecent, offensive, pornographic, abusive, liable to incite racial hatred, discriminatory, menacing, scandalous, inflammatory, blasphemous, in breach of confidence, in breach of privacy or which may cause annoyance or inconvenience;
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            2.for which you have not obtained all necessary licenses and/or approvals;
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            3.which constitutes or encourages conduct that would be considered a criminal offence, gives rise to civil liability, is otherwise unlawful or infringes the rights of any third party, in any country in the world; or
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            4.which is technically harmful (including, without limitation, computer viruses, logic bombs, Trojan horses, worms, harmful components, corrupted data or other malicious software or harmful data).
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            5.You may not misuse the Application (including, without limitation, by hacking)
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            6.We will co-operate fully with any law enforcement authorities or court order requesting or directing us to disclose the identity of, or locate, anyone posting any material in breach of this clause 3.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            4. LICENCE
          </Text>
          <Text style={styles.parag}>
            1.You are permitted to view, print and download extracts from the Application for your own use on the basis that:
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            1.no documents or related graphics on the Application are modified in any way;
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.no graphics on the Application are used separately from the corresponding text; and
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.our copyright notices and this permission notice appear in all copies.
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            1.Unless otherwise stated, the copyright and other intellectual property rights in all material on the Application (including, without limitation, photographs and graphical images) are owned by us or our licensors. Saved as agreed otherwise, any use of extracts from the Application other than in accordance with clause 4.1 is prohibited, and if you breach clause 4.1, your permission to use the Application automatically terminates and you must immediately destroy any downloaded or printed extracts from the Application.
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            2.Subject to clause 4.1, no part of the Application may be reproduced or stored on any other Application or included in any public or private electronic retrieval system or service without our prior written permission.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            5. DISCLAIMER
          </Text>
          <Text style={styles.parag}>
            1.To the extent permitted by law we hereby exclude:
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            1.all conditions, warranties and other terms which might otherwise be implied by statute, common law or the law of equity; and
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            2.any liability for any direct, indirect or consequential loss or damage incurred by any person in connection with the Application or in connection with the use, inability to use, or results of the use of the Application, any web Applications linked to it and any materials posted on it, including, without limitation any liability for:
          </Text>
          <Text style={[styles.parag, { paddingTop: 5, paddingLeft: 30 }]}>
            (a) loss of income or revenue;
          </Text>
          <Text style={[styles.parag, { paddingTop: 5, paddingLeft: 30 }]}>
            (b) loss of business;
          </Text>
          <Text style={[styles.parag, { paddingTop: 5, paddingLeft: 30 }]}>
            (c) loss of profits or contracts;
          </Text>
          <Text style={[styles.parag, { paddingTop: 5, paddingLeft: 30 }]}>
            (d) loss of anticipated savings;
          </Text>
          <Text style={[styles.parag, { paddingTop: 5, paddingLeft: 30 }]}>
            (e) loss of data;
          </Text>
          <Text style={[styles.parag, { paddingTop: 5, paddingLeft: 30 }]}>
            (f) loss of goodwill;
          </Text>
          <Text style={[styles.parag, { paddingTop: 5, paddingLeft: 30 }]}>
            (g) wasted management or office time; and
          </Text>
          <Text style={[styles.parag, { paddingTop: 5, paddingLeft: 30 }]}>
            (h) for any other loss or damage of any kind, however arising and whether caused by tort (including negligence), breach of contract or otherwise, even if foreseeable.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.This does not affect our liability for death or personal injury arising from our negligence, nor our liability for fraudulent misrepresentation or misrepresentation as to a fundamental matter, nor any other liability which cannot be excluded or limited under applicable law.
          </Text>


        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            6. INFORMATION ABOUT YOU AND YOUR VISITS TO OUR APPLICATION
          </Text>
          <Text style={styles.parag}>
            Any information about you that we process will be processed in accordance with our privacy policy Privacy Policy. By using the Application, you consent to such processing.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            7. TERMINATION
          </Text>
          <Text style={styles.parag}>
            1.We may, at our sole discretion, restrict your access to the Application and/or refuse to correspond with you without prior notice where:
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            1.there is a regulatory or statutory change limiting our ability to provide access to the Application;
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.there is any event beyond our reasonable control preventing us from providing access to the Application (for example, and without limitation, technical difficulties, capacity problems and communications failures); or
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.we consider that you are abusing the Application or are otherwise acting in breach of the Conditions.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            8. DOMAIN NAME PROTECTION
          </Text>
          <Text style={styles.parag}>
            You agree not to register any domain name that includes the word 'WINCHIT'; infers it is connected to us or in any way casts aspersions on us.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            9. GENERAL
          </Text>
          <Text style={styles.parag}>
            1.Unless otherwise specified, the Application is directed solely at those who access it from England and Wales. Should you choose to access the Application from locations outside England and Wales then you will be responsible for compliance with local laws if and to the extent local laws are applicable.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.You warrant that it is legal for you to view the Application in the jurisdiction to which you are subject. You are responsible for compliance with all laws of that jurisdiction, in viewing or using its contents.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.A failure or delay in enforcing compliance with one or more provisions of these Conditions shall not constitute a waiver of any other provision of these Conditions.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            4.No provision of the Conditions shall be enforceable under the Contracts (Rights of Third Parties) Act 1999 by any third party.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            5.If any provisions of the Conditions shall be unlawful, void or for any reason unenforceable then that provision shall be deemed severable and shall not affect the validity and enforceability of the remaining provisions.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            6.The Conditions constitute the entire agreement between ourselves as to your use of the Application and shall supersede any prior agreement or representation in respect thereof.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            7.Any and all notices to be given by either one of us to the other pursuant to or in connection with the Conditions shall be deemed sufficiently given when forwarded by e-mail or facsimile transmission in each case addressed to you at any e-mail address or facsimile number you have given us or to us at the e-mail address or facsimile number displayed at the start of these General Conditions.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            8.The Conditions are governed by the laws of England and Wales and you agree to submit to the exclusive jurisdiction of the English courts.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2.5), }]}>
            PART B
          </Text>
          <Text style={[styles.header, { fontSize: responsiveFontSize(3), }]}>
            SUPPLEMENTAL CONDITIONS
          </Text>
          <Text style={[styles.header, { fontSize: responsiveFontSize(3), paddingTop: -15 }]}>
            (Relevant only to Members)
          </Text>
          <Text style={styles.parag}>
            Please note that these terms and conditions are supplemental to the General Conditions. The Conditions (Parts A and B) form the basis of the agreement that you enter into with us in order to Register and become a Member (the "Agreement") and will govern your conduct as a Member.
          </Text>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            1. REGISTRATION
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.Only those in a position to form legally binding contracts under English law may Register. Registration is not open to persons aged under 18 or to any persons whose Membership has been suspended or terminated. If you are Registering as a business entity, you represent that you have the authority to bind the entity to this Agreement.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.Each Registration is for a single user only. We do not permit you to share your user name and password with any other person nor with multiple users on a network. Furthermore, your Membership may not be transferred to a third party.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.Responsibility for the security of any passwords issued rests with you and you are responsible for all actions taken with your user name and password.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            2. OUR SERVICES - NEUTRAL VENUE
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.We are not a transportation service provider, freight forwarder, broker or intermediary of any sort. The Application acts as a neutral venue through which Transport Providers and Users can meet and enter into negotiations with a view to entering into Transactions. We are in no way involved in the actual Transaction. We have no, and assume no, control over the quality, safety, or legal aspects of the Jobs and/or Transactions that take place through the Application.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.If you are a Transport Provider you hereby agree that the Application is for breakdown or transportation related services only and that work that you provide will only involve these services. Except with our prior written agreement, you agree that you will not use your Membership as a means to market or sell any goods products or other services unrelated to the Job.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.It is the responsibility of the User to select a suitable Transport Provider for the provision of the Job and the responsibility of the User and the Transport Provider to negotiate the terms of the Transaction.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            3. GENERAL DISCLAIMER
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.Save where expressly stated otherwise in the Conditions, and only to the extent so stated, no provision of the Conditions shall be enforceable under the Contracts (Rights of Third Parties) Act 1999 and the Conditions do not give rise to any legal contracts, liabilities, obligations, claims or other benefits or protection between Members or in favour of third parties. Your contract in connection with a Transaction will be with the other Member and, as a result, we can give no commitments of any nature about the other Member (whether User, Transport Provider or Successful Transport Provider as defined hereafter) or the Job, whether as to quality, quantity, delivery or price.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.We assume no responsibility for claims made by Transport Providers with respect to their licenses, insurance, registration, membership or trade association or indeed any other claim made at any point during the Transaction or quoting process. We operate purely as a neutral venue through which Transport Providers and Users may agree on a price for a Job.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            4. UNLAWFUL TRANSACTIONS
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.Members shall not use the Application for unlawful activities. Any Job or aspect of a Transaction carried out, or sought to be carried out unlawfully, by either Transport Provider or User, is prohibited.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.Certain Transactions may be governed by statutory or other regulations and cannot therefore be negotiated freely. It is for the Members to identify and adhere to such regulations.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            5. TRANSPORTATION
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.The posting of Jobs for the transportation of items other than vehicles is prohibited or restricted. If you are unsure of the legality of your shipment, we recommend you contact our customer services team via the contact details at the end of these Supplemental Conditions, prior to listing the Job. A member of our team will be able to refer you to the appropriate authority to answer your question.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.Full responsibility for compliance with all laws and regulations related to the transportation of vehicles rests with the parties to the Transaction. Anyone who sends, or causes to be sent, a prohibited or restricted item or hazardous material may be subject to severe regulatory, or indeed criminal penalties.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.In order to assist Members we provide distance calculations and driving directions (or links to 3rd party driving directions) as part of our service (the "Directions"). However the Directions should be used as a guide only and you should always drive in accordance with national rules, regulations, and highway codes. The Directions may not take into consideration issues such as road closures, direction of traffic, one-way systems, emergency access roads, height regulations, road conditions or restrictions on manoeuvrability. No representation is made or warranty given as to the content or usability of the Directions or their appropriateness for any particular journey or vehicle. We assume no responsibility for any loss, damage, or delay howsoever resulting from use of these Directions. However, if you do find an error or omission, please let us know so we can notify the relevant persons to enable them to correct the error or omission and improve the service. We recommend that you verify any vehicle pickup and delivery information that we provide with the other party to the Transaction.
          </Text>

        </View>

        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            6. FEES
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.WINCHIT is free to join either as a transport provider or user and it is free to request quotes. We charge a success fee (the "Fee") to Transport Providers who have secured a Job ("Successful Transport Providers"). A Job will be considered to be secured if after quoting, messaging or contacting the User via the Application a Transport Provider is paid the Deposit (as defined hereafter).
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.When you become a Member you will be allocated an account into which Deposits will be paid and from which Fees (in each case as defined hereafter) will be deducted by us in accordance with this clause 6 (the "Account")
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.The Fee is a fixed percentage of the Successful Transport Provider's accepted quote price. The Fee is dynamically calculated at the time of placing a quote. Transport Provider's may quickly and easily view the Fee amount charged on a Job by visiting their sales report.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            4.The incurring of the Fee is independent of the actual performance of the Job. Subject to clause 7, the obligation to pay the Fee therefore still applies if a Job is placed via the Application but is not subsequently carried out and/or the Transaction is later terminated. We may waive our right to receive the Fee as a gesture of goodwill; however the grant of any such waiver is entirely within our discretion and if so granted is always without accepting any legal obligation to do so.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            5.As a User, when you accept a quote, you will pay a deposit in the amount of the quote price (the "Deposit") into your Account which is immediately transferred to the Successful Transport Provider's Account from which we then debit the Fee.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            6.If you are a Transport Provider you are responsible for collecting and remitting any and all VAT associated with a Transaction. Your quote amount for the Job is inclusive of VAT in accordance with clause 12.1.2. You shall not submit a quote amount excluding VAT and then charge VAT on top of your quote price once your quote has been accepted.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            7.We reserve the right to waive or change the basis for the calculation of the Fee at any time. We may also temporarily change or suspend the Fee for a promotional period. Any such changes will be described on the Application.
          </Text>

        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            7. CANCELLATIONS
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.If a Job is cancelled by a Successful Transport Provider AFTER a quote was accepted but BEFORE any work on the Job commenced (a "Cancellation") the user may seek to file a "Cancellation Request" and have the Deposit returned to them either as Credit to use on future WINCHIT deposit payments or a direct Refund to the funding payment method used. A cancellation request must be filed within 28 days of quote acceptance, requests made after this time will be invalid. If a cancellation request is accepted, the user can choose to receive either a Credit or Refund and this will be issued in the amount of the Deposit already paid.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.Credit may be used to accept future quotes on WINCHIT within 2 years of the "Cancellation Request" date. After a period of 2 years from the date of the "Cancellation Request", this credit will expire and be un-usable. WINCHIT credit is non withdrawable / refundable and may only be used for accepting quotes on WINCHIT.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.Refunds of Deposits will be made within 5 working days of the "Cancellation Request" being accepted. Refunds can only be sent to the same source from which the funds originated.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            4.Users and Successful Transport Providers will negotiate directly once there has been a successful quote. Either party can make a Cancellation Request; however, it should only make one once all reasonable attempts to reach an agreeable solution have been exhausted and it is clear that the Job will not be performed. When you make a Cancellation Request the other party to the proposed Transaction will be notified and will have 24 hours to respond by either:
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            1.Users and Successful Transport Providers will negotiate directly once there has been a successful quote. Either party can make a Cancellation Request; however, it should only make one once all reasonable attempts to reach an agreeable solution have been exhausted and it is clear that the Job will not be performed. When you make a Cancellation Request the other party to the proposed Transaction will be notified and will have 24 hours to respond by either:
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 25 }]}>
            2.rejecting the Cancellation Request and requesting review by our staff.
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 30 }]}>
            1.If your Cancellation Request is accepted by the other party the accepted quote can be retracted and the Job can either be relisted or deleted. If the request is rejected by the other party, then it is sent to us for review and a decision will be made on whether to approve or not to approve the Cancellation Request. Once we have given our verdict on whether to approve the Cancellation Request we will not enter into any further correspondence - our decision is final.
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 30 }]}>
            2.If the other party does not respond within the 24 hour grace period, your Cancellation Request and reason will automatically be accepted. Depending on the reasons for the Cancellation Request, any amounts associated with the Deposit or the Fee may be credited to your WINCHIT account at our sole discretion and in line with clause 7.1.
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 30 }]}>
            3.Any cancellation requests by the User within 24 hours of the delivery date will incur an automatic Fee equating to 25% of the quote price.
          </Text>
          <Text style={[styles.parag, { paddingTop: 10, paddingLeft: 30 }]}>
            4.We take abuse of the procedure for Cancellation Requests very seriously. Abuse includes submitting false or exaggerated reasons, attempting to retract accepted quotes, or colluding with other Members to abuse the procedure. If a Member is found abusing or is suspected of abusing the procedure in this clause 7 his Cancellation Request will automatically be denied and his Membership may be revoked without further notice and/or he may also be subject to additional fees.
          </Text>


        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            8. FEEDBACK
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.Whilst we are unable ourselves to conduct any due diligence on our Members, we do enable Users and Successful Transport Providers to provide feedback evaluations on each other's performance in the course of the Transaction including but not limited to the performance of the Job (or, as the case may be, their failure to enter into a Transaction and/or perform the Job). The evaluations seek to provide Members with guidance on the skills and/or reliability of other Members prior to quoting or, in the case of Users accepting a quote from a Transport Provider.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.The feedback process involves leaving a rating along with a short comment about the performance of the Member. There are three feedback scores that you can give: +1 (positive,) 0 (neutral), and -1 (negative). A Member's overall feedback score is the average score of the ratings that he or she has received.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.You accept that by posting a Job or by quoting on a Job it is probable that another Member will leave feedback about you and you acknowledge that your feedback consists solely of comments left by other Members and the overall feedback score calculated in accordance with clause 8.2. You agree that you will not use any feedback received on the Application on any venue or web Application that is not the Application. Do always use common sense and respect when leaving feedback on another Member as unwarranted, potentially libellous feedback could result in legal claims being made against you. We do not censor feedback or investigate it for accuracy, and you acknowledge that we are in no way legally responsible for any feedback that is left.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            4.Any use of profanity, libellous behaviour, illegal activity, or any other form of abuse of the feedback function or any other part of the Application may result in a ban from further use of the Application and, if applicable, being reported to any relevant authorities.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            9. NO AGENCY
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            Nothing herein shall create or be deemed to create any joint venture, agency or partnership relationship between ourselves and any Members whatsoever. Members shall not hold themselves out as implying any such relationship with us.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            10. INFORMATION YOU SUPPLY
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.You are solely responsible for the information you provide to us and/or other Members in the Registration, shipping, or transportation process (which shall include anything posted on the Application) ("Information"). The Information must be true, legal, accurate, and non-fraudulent.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.Other than personally identifiable information, which is covered under our Privacy Policy (accessible by clicking on the link PRIVACY POLICY any Information shall be considered non-confidential and non-proprietary. We shall have no obligations with respect to such material. We shall be free to copy, disclose, distribute, incorporate and otherwise use the Information and all data, images, sounds, text and other things embodied therein for any and all commercial or non-commercial purposes.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.You agree to use common sense and good judgment when conducting or posting any Information. We insist that all Members abide by netiquette and communicate with each other in a respectful manner.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            11. FRAUD
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.An important aspect of the Application is the ability of Members to leave feedback about each other (whether positive, neutral or negative). As described in clause 8, the feedback you receive is likely to influence the choices that other Members make as to whether to negotiate a Transaction with you. Accordingly, to preserve the integrity of the feedback system, you agree not to:
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.improperly influence in any manner, or cause another to improperly influence in any manner, the feedback of a Member; or
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.post or attempt to post, in any manner or by any means, a feedback review on your own account.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            12. REJECTION OR REMOVAL OF MEMBERS
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            1.We reserve the right to reject your Registration or cancel your Membership at any time and for any reason or for no reason and without notice to you.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            2.We reserve the right to notify other Members of any actions that we, in our sole discretion deem serious, and which have led to the cancellation of your Membership.
          </Text>
          <Text style={[styles.parag, { paddingTop: 15 }]}>
            3.If you are so removed or rejected, you may appeal for reinstatement. Your appeal must include a written statement as to why you should be reinstated along with your contact information. Your appeal may be reviewed at our discretion and any determination as to your reinstatement will be at our sole discretion. Your submission of an appeal does not, in any manner, guarantee that you will be reinstated or that the appeal will necessarily be reviewed. We will contact you as to our decision to reinstate you. We are not obligated to give you any reasoning as to our decision. All decisions are final.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            13. CONFIDENTIALITY/NON-DISCLOSURE
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            During the course of your Membership we may disclose to you, or you may otherwise learn of or discover, our documents, business practices, object code, source code, management styles, day-to-day business operations, capabilities, systems, current and future strategies, marketing information, financial information, software, technologies, processes, procedures, methods and Applications, or other aspects of our business. You hereby agree that any and all of this information is confidential and shall be our sole and exclusive intellectual property. Any disclosure of our information to a third party (specifically including a direct competitor) is strictly prohibited. All obligations contained herein will survive the termination of this Agreement.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            14. NON-SOLICITATION
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            During the course of your Membership we may disclose to you, or you may otherwise learn of or discover, our documents, business practices, object code, source code, management styles, day-to-day business operations, capabilities, systems, current and future strategies, marketing information, financial information, software, technologies, processes, procedures, methods and Applications, or other aspects of our business. You hereby agree that any and all of this information is confidential and shall be our sole and exclusive intellectual property. Any disclosure of our information to a third party (specifically including a direct competitor) is strictly prohibited. All obligations contained herein will survive the termination of this Agreement.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            15. USE OF WINCHIT
          </Text>
          <Text style={[styles.parag, { paddingTop: 0 }]}>
            During the course of your Membership we may disclose to you, or you may otherwise learn of or discover, our documents, business practices, object code, source code, management styles, day-to-day business operations, capabilities, systems, current and future strategies, marketing information, financial information, software, technologies, processes, procedures, methods and Applications, or other aspects of our business. You hereby agree that any and all of this information is confidential and shall be our sole and exclusive intellectual property. Any disclosure of our information to a third party (specifically including a direct competitor) is strictly prohibited. All obligations contained herein will survive the termination of this Agreement.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(2), }]}>
            16. NO CONVICTIONS
          </Text>
          <Text style={[styles.parag, { paddingBottom: 0 }]}>
            You represent that you, and any individuals associated with you who will be involved in a Transaction have not been convicted of a crime which is related in any way to the shipping and/or transportation or haulage business. Furthermore, you warrant and represent that there are currently no legal proceedings instituted against you that would prevent you from performing a Transaction to which you are a party or your obligations under the Conditions.
          </Text>
        </View>
        <View>
          <Text style={[styles.header, { fontSize: responsiveFontSize(1.5), }]}>
            Last Revised Date:28TH Mar, 2020
          </Text>
        </View>
      </View>
    </ScrollView>
  )
}
export default TermAndServiceScreen;

