import React, { useState } from 'react';
import { StyleSheet, ScrollView, Text } from 'react-native';
import Button from './src/components/Button';
import TextField from './src/components/TextField';
import { ToastProvider, useToast } from './src/components/Toast';
import ProgressBar from './src/components/ProgressBar';
import AttendanceCard from './src/components/AttendanceCard';
import tokens from './src/tokens/tokens';

// ─────────────────────────────────────────
// Inner screen — has access to useToast
// ─────────────────────────────────────────
function Screen() {
  const { showToast } = useToast();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('Radhika Sharma');
  const [pan, setPan] = useState('BYDPC0243F');

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* ══════════════════════════════════════
          ATTENDANCE CARD
      ══════════════════════════════════════ */}
      <Text style={styles.heading}>Attendance Card</Text>

      <Text style={styles.label}>Present — Full Shift</Text>
      <AttendanceCard
        attendanceStatus="present"
        shiftType="fullShift"
        shiftTiming="7:00 AM - 12:00 PM"
        loginTime="6:40 AM"
        loginStatus="verified"
        logoutTime="11:50 AM"
        logoutStatus="verified"
      />

      <Text style={styles.label}>Present — Full Shift (Shift Change)</Text>
      <AttendanceCard
        attendanceStatus="present"
        shiftType="fullShift"
        oldShiftTiming="7:00 AM - 12:00 PM"
        newShiftTiming="9:00 AM - 12:00 PM"
        loginTime="6:40 AM"
        loginStatus="verified"
        logoutTime="11:50 AM"
        logoutStatus="verified"
      />

      <Text style={styles.label}>Present — Missed Full Shift</Text>
      <AttendanceCard
        attendanceStatus="present"
        shiftType="missedFullShift"
        shiftTiming="7:00 AM - 12:00 PM"
        loginTime="6:40 AM"
        loginStatus="verified"
        logoutTime="11:50 AM"
        logoutStatus="verified"
      />

      <Text style={styles.label}>Present — Full Shift (Warning on Logout)</Text>
      <AttendanceCard
        attendanceStatus="present"
        shiftType="fullShift"
        shiftTiming="7:00 AM - 12:00 PM"
        loginTime="6:40 AM"
        loginStatus="verified"
        logoutTime="12:40 AM"
        logoutStatus="warning"
      />

      <Text style={styles.label}>Present — Full Shift (Login error)</Text>
      <AttendanceCard
        attendanceStatus="present"
        shiftType="fullShift"
        shiftTiming="7:00 AM - 12:00 PM"
        loginTime="7:11 AM"
        loginStatus="error"
        logoutTime="12:10 AM"
        logoutStatus="verified"
      />

      <Text style={styles.label}>Absent — False Attendance</Text>
      <AttendanceCard
        attendanceStatus="absent"
        shiftType="falseAttendance"
        shiftTiming="9:00 AM - 12:00 PM"
        loginStatus="missing"
        logoutStatus="missing"
      />

      <Text style={styles.label}>Absent — No Show</Text>
      <AttendanceCard
        attendanceStatus="absent"
        shiftType="noShow"
        shiftTiming="9:00 AM - 12:00 PM"
        loginStatus="missing"
        logoutStatus="missing"
      />

      <Text style={styles.label}>Disabled / Inactive</Text>
      <AttendanceCard
        attendanceStatus="present"
        shiftType="missedFullShift"
        shiftTiming="7:00 AM - 12:00 PM"
        loginTime="BYDPC0243F"
        loginStatus="error"
        logoutTime="11:50 AM"
        logoutStatus="verified"
        disabled
      />

      {/* ══════════════════════════════════════
          PROGRESS BAR
      ══════════════════════════════════════ */}
      <Text style={styles.heading}>Progress Bar</Text>

      {/* ── Linear ─────────────────────────── */}
      <Text style={styles.sectionTitle}>Linear — Neutral</Text>

      <Text style={styles.label}>0%</Text>
      <ProgressBar value={0} color="neutral" />

      <Text style={styles.label}>25%</Text>
      <ProgressBar value={25} color="neutral" />

      <Text style={styles.label}>50%</Text>
      <ProgressBar value={50} color="neutral" />

      <Text style={styles.label}>75%</Text>
      <ProgressBar value={75} color="neutral" />

      <Text style={styles.label}>100%</Text>
      <ProgressBar value={100} color="neutral" />

      {/* ── Linear with Indicator ───────────── */}
      <Text style={styles.sectionTitle}>Linear — With Indicator</Text>

      <Text style={styles.label}>25%</Text>
      <ProgressBar value={25} color="neutral" showIndicator />

      <Text style={styles.label}>50%</Text>
      <ProgressBar value={50} color="neutral" showIndicator />

      <Text style={styles.label}>75%</Text>
      <ProgressBar value={75} color="neutral" showIndicator />

      {/* ── Linear Primary ─────────────────── */}
      <Text style={styles.sectionTitle}>Linear — Primary</Text>

      <Text style={styles.label}>33%</Text>
      <ProgressBar value={33} color="primary" />

      <Text style={styles.label}>66%</Text>
      <ProgressBar value={66} color="primary" />

      <Text style={styles.label}>100%</Text>
      <ProgressBar value={100} color="primary" />

      {/* ── Sizes ──────────────────────────── */}
      <Text style={styles.sectionTitle}>Size</Text>

      <Text style={styles.label}>sm (4px)</Text>
      <ProgressBar value={60} size="sm" color="neutral" />

      <Text style={styles.label}>md (6px) — default</Text>
      <ProgressBar value={60} size="md" color="neutral" />

      <Text style={styles.label}>lg (8px)</Text>
      <ProgressBar value={60} size="lg" color="neutral" />

      {/* ── Segmented ──────────────────────── */}
      <Text style={styles.sectionTitle}>Segmented — 4 Steps</Text>

      <Text style={styles.label}>Step 0 of 4</Text>
      <ProgressBar value={0} type="segmented" segments={4} color="neutral" />

      <Text style={styles.label}>Step 1 of 4</Text>
      <ProgressBar value={25} type="segmented" segments={4} color="neutral" />

      <Text style={styles.label}>Step 2 of 4</Text>
      <ProgressBar value={50} type="segmented" segments={4} color="neutral" />

      <Text style={styles.label}>Step 3 of 4</Text>
      <ProgressBar value={75} type="segmented" segments={4} color="neutral" />

      <Text style={styles.label}>Step 4 of 4</Text>
      <ProgressBar value={100} type="segmented" segments={4} color="neutral" />

      <Text style={styles.sectionTitle}>Segmented — 5 Steps (Primary)</Text>

      <Text style={styles.label}>Step 0 of 5</Text>
      <ProgressBar value={0} type="segmented" segments={5} color="primary" />

      <Text style={styles.label}>Step 2 of 5</Text>
      <ProgressBar value={40} type="segmented" segments={5} color="primary" />

      <Text style={styles.label}>Step 5 of 5</Text>
      <ProgressBar value={100} type="segmented" segments={5} color="primary" />


      {/* ══════════════════════════════════════
          TOAST
      ══════════════════════════════════════ */}
      <Text style={styles.heading}>Toast</Text>

      <Text style={styles.label}>Success</Text>
      <Button
        label="PAN Verification Successful!"
        variant="success"
        fullWidth
        onPress={() =>
          showToast({ type: 'success', message: 'PAN Verification Successful!' })
        }
      />

      <Text style={styles.label}>Error</Text>
      <Button
        label="PAN Verification Failed!"
        variant="destructive"
        fullWidth
        onPress={() =>
          showToast({ type: 'error', message: 'PAN Verification Failed!' })
        }
      />

      <Text style={styles.label}>Info</Text>
      <Button
        label="Show Info Toast"
        variant="neutralStroke"
        fullWidth
        onPress={() =>
          showToast({ type: 'info', message: 'Your profile is under review.' })
        }
      />

      <Text style={styles.label}>Warning</Text>
      <Button
        label="Show Warning Toast"
        variant="secondary"
        fullWidth
        onPress={() =>
          showToast({
            type: 'warning',
            message: 'Session will expire in 5 minutes.',
          })
        }
      />

      {/* ══════════════════════════════════════
          TEXT FIELD
      ══════════════════════════════════════ */}
      <Text style={styles.heading}>Input Field</Text>

      <Text style={styles.sectionTitle}>States</Text>

      <Text style={styles.label}>Default</Text>
      <TextField
        label="Full Name"
        placeholder="Enter your full name"
        helperText="This will appear on your profile"
        showChangeAction
        value={fullName}
        onChangeText={setFullName}
      />

      <Text style={styles.label}>Focus (tap to activate)</Text>
      <TextField
        label="Email Address"
        placeholder="you@example.com"
        helperText="We'll send a verification email"
        showChangeAction
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <Text style={styles.label}>Filled</Text>
      <TextField
        label="Mobile Number"
        helperText="We'll send an OTP to verify"
        showChangeAction
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Error</Text>
      <TextField
        label="Full Name"
        value={pan}
        onChangeText={setPan}
        errorText="Please enter a valid PAN"
        showChangeAction
      />

      <Text style={styles.label}>Disabled</Text>
      <TextField
        label="Full Name"
        value="BYDPC0243F"
        helperText="Please enter a valid PAN"
        disabled
        showChangeAction
      />

      <Text style={styles.sectionTitle}>Size</Text>

      <Text style={styles.label}>56</Text>
      <TextField
        label="Full Name"
        placeholder="Enter your full name"
        size={56}
        showChangeAction
      />

      <Text style={styles.label}>48 (default)</Text>
      <TextField
        label="Email Address"
        placeholder="you@example.com"
        size={48}
        showChangeAction
      />

      <Text style={styles.label}>40</Text>
      <TextField
        label="Mobile Number"
        placeholder="+91 00000 00000"
        size={40}
        showChangeAction
      />

      {/* ══════════════════════════════════════
          BUTTON
      ══════════════════════════════════════ */}
      <Text style={styles.heading}>Button</Text>

      <Text style={styles.sectionTitle}>Style</Text>

      <Text style={styles.label}>Primary</Text>
      <Button label="Button" variant="primary" onPress={() => { }} />

      <Text style={styles.label}>Secondary</Text>
      <Button label="Button" variant="secondary" onPress={() => { }} />

      <Text style={styles.label}>Tertiary</Text>
      <Button label="Button" variant="tertiary" onPress={() => { }} />

      <Text style={styles.label}>Neutral – Filled</Text>
      <Button label="Button" variant="neutralFilled" onPress={() => { }} />

      <Text style={styles.label}>Neutral – Stroke</Text>
      <Button label="Button" variant="neutralStroke" onPress={() => { }} />

      <Text style={styles.label}>Destructive</Text>
      <Button label="Button" variant="destructive" onPress={() => { }} />

      <Text style={styles.label}>Success</Text>
      <Button label="Button" variant="success" onPress={() => { }} />

      <Text style={styles.label}>Link Button</Text>
      <Button label="Button" variant="linkButton" onPress={() => { }} />

      <Text style={styles.label}>Text Button</Text>
      <Button label="Button" variant="textButton" onPress={() => { }} />

      <Text style={styles.sectionTitle}>Size</Text>

      <Text style={styles.label}>L — 56</Text>
      <Button label="Button" size="L" fullWidth onPress={() => { }} />

      <Text style={styles.label}>M — 48</Text>
      <Button label="Button" size="M" fullWidth onPress={() => { }} />

      <Text style={styles.label}>S — 40</Text>
      <Button label="Button" size="S" fullWidth onPress={() => { }} />

      <Text style={styles.label}>XS — 32</Text>
      <Button label="Button" size="XS" fullWidth onPress={() => { }} />

      <Text style={styles.sectionTitle}>Content</Text>

      <Text style={styles.label}>Default</Text>
      <Button label="Button" content="default" onPress={() => { }} />

      <Text style={styles.label}>Icon Left</Text>
      <Button label="Button" content="iconLeft" onPress={() => { }} />

      <Text style={styles.label}>Icon Right</Text>
      <Button label="Button" content="iconRight" onPress={() => { }} />

      <Text style={styles.label}>Icon Both</Text>
      <Button label="Button" content="iconBoth" onPress={() => { }} />

      <Text style={styles.label}>Icon Only</Text>
      <Button label="Button" content="iconOnly" onPress={() => { }} />

      <Text style={styles.sectionTitle}>State</Text>

      <Text style={styles.label}>Active</Text>
      <Button label="Button" onPress={() => { }} />

      <Text style={styles.label}>Disabled</Text>
      <Button label="Button" disabled onPress={() => { }} />

      <Text style={styles.label}>Loading</Text>
      <Button label="Button" loading onPress={() => { }} />

    </ScrollView>
  );
}

// ─────────────────────────────────────────
// Root — wrap with ToastProvider
// ─────────────────────────────────────────
export default function App() {
  return (
    <ToastProvider>
      <Screen />
    </ToastProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: tokens.spacing[5],
    paddingTop: tokens.spacing[12],
    paddingBottom: tokens.spacing[10],
    gap: tokens.spacing[3],
    backgroundColor: tokens.colors.white,
  },
  heading: {
    fontFamily: tokens.fonts.bold,
    fontSize: tokens.fontSizes.h1,
    color: tokens.colors.gray[900],
    marginTop: tokens.spacing[6],
    marginBottom: tokens.spacing[2],
  },
  sectionTitle: {
    fontFamily: tokens.fonts.bold,
    fontSize: tokens.fontSizes.h3,
    color: tokens.colors.gray[700],
    marginTop: tokens.spacing[4],
    marginBottom: tokens.spacing[1],
  },
  label: {
    fontFamily: tokens.fonts.medium,
    fontSize: tokens.fontSizes.caption,
    color: tokens.colors.gray[400],
    marginTop: tokens.spacing[1],
  },
});