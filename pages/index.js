
export default function Home() {
  return (
    <div className="p-6">
      <div dangerouslySetInnerHTML={ __html: `
<div class="max-w-3xl mx-auto mt-10 space-y-6">
  <h1 class="text-3xl font-bold mb-6">Sales Entry Form (v3)</h1>
  <form method="POST" action="https://formspree.io/f/moqgqzya">

    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">ENTER LAST NAME</label>
      <input type="text" name="B1" placeholder="ENTER LAST NAME" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">ENTER FIRST NAME</label>
      <input type="text" name="C1" placeholder="ENTER FIRST NAME" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">ENTER SPOUSE FULL NAME</label>
      <input type="text" name="D1" placeholder="ENTER SPOUSE FULL NAME" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">ENTER ADDRESS</label>
      <input type="text" name="B2" placeholder="ENTER ADDRESS" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Zip Code</label>
      <input type="text" name="C2" placeholder="Zip Code" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Community</label>
      <input type="text" name="B3" placeholder="Community" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">ENTER GATE CODE</label>
      <input type="text" name="B4" placeholder="ENTER GATE CODE" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">ENTER PHONE</label>
      <input type="text" name="B5" placeholder="ENTER PHONE" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">ENTER EMAIL</label>
      <input type="text" name="B6" placeholder="ENTER EMAIL" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B8</label>
      <input type="text" name="B8" placeholder="Field B8" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B9</label>
      <input type="text" name="B9" placeholder="Field B9" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B10</label>
      <input type="text" name="B10" placeholder="Field B10" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B11</label>
      <input type="text" name="B11" placeholder="Field B11" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B12</label>
      <input type="text" name="B12" placeholder="Field B12" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B13</label>
      <input type="text" name="B13" placeholder="Field B13" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B14</label>
      <input type="text" name="B14" placeholder="Field B14" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B15</label>
      <input type="text" name="B15" placeholder="Field B15" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B16</label>
      <input type="text" name="B16" placeholder="Field B16" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B17</label>
      <input type="text" name="B17" placeholder="Field B17" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B18</label>
      <input type="text" name="B18" placeholder="Field B18" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B20</label>
      <input type="text" name="B20" placeholder="Field B20" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B21</label>
      <input type="text" name="B21" placeholder="Field B21" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B22</label>
      <input type="text" name="B22" placeholder="Field B22" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B23</label>
      <input type="text" name="B23" placeholder="Field B23" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B25</label>
      <input type="text" name="B25" placeholder="Field B25" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B30</label>
      <input type="text" name="B30" placeholder="Field B30" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B31</label>
      <input type="text" name="B31" placeholder="Field B31" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B32</label>
      <input type="text" name="B32" placeholder="Field B32" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B33</label>
      <input type="text" name="B33" placeholder="Field B33" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B34</label>
      <input type="text" name="B34" placeholder="Field B34" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B38</label>
      <input type="text" name="B38" placeholder="Field B38" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B41</label>
      <input type="text" name="B41" placeholder="Field B41" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B42</label>
      <input type="text" name="B42" placeholder="Field B42" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B43</label>
      <input type="text" name="B43" placeholder="Field B43" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B44</label>
      <input type="text" name="B44" placeholder="Field B44" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B45</label>
      <input type="text" name="B45" placeholder="Field B45" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B46</label>
      <input type="text" name="B46" placeholder="Field B46" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B52</label>
      <input type="text" name="B52" placeholder="Field B52" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B53</label>
      <input type="text" name="B53" placeholder="Field B53" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B54</label>
      <input type="text" name="B54" placeholder="Field B54" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B55</label>
      <input type="text" name="B55" placeholder="Field B55" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B56</label>
      <input type="text" name="B56" placeholder="Field B56" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B57</label>
      <input type="text" name="B57" placeholder="Field B57" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B58</label>
      <input type="text" name="B58" placeholder="Field B58" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B59</label>
      <input type="text" name="B59" placeholder="Field B59" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B60</label>
      <input type="text" name="B60" placeholder="Field B60" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B61</label>
      <input type="text" name="B61" placeholder="Field B61" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B62</label>
      <input type="text" name="B62" placeholder="Field B62" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B64</label>
      <input type="text" name="B64" placeholder="Field B64" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field D64</label>
      <input type="text" name="D64" placeholder="Field D64" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B65</label>
      <input type="text" name="B65" placeholder="Field B65" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field D65</label>
      <input type="text" name="D65" placeholder="Field D65" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B66</label>
      <input type="text" name="B66" placeholder="Field B66" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field D66</label>
      <input type="text" name="D66" placeholder="Field D66" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B69</label>
      <input type="text" name="B69" placeholder="Field B69" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B71</label>
      <input type="text" name="B71" placeholder="Field B71" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B73</label>
      <input type="text" name="B73" placeholder="Field B73" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B75</label>
      <input type="text" name="B75" placeholder="Field B75" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B77</label>
      <input type="text" name="B77" placeholder="Field B77" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F69</label>
      <input type="text" name="F69" placeholder="Field F69" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F70</label>
      <input type="text" name="F70" placeholder="Field F70" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F71</label>
      <input type="text" name="F71" placeholder="Field F71" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F73</label>
      <input type="text" name="F73" placeholder="Field F73" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F74</label>
      <input type="text" name="F74" placeholder="Field F74" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field H76</label>
      <input type="text" name="H76" placeholder="Field H76" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B80</label>
      <input type="text" name="B80" placeholder="Field B80" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field B84</label>
      <input type="text" name="B84" placeholder="Field B84" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E11</label>
      <input type="text" name="E11" placeholder="Field E11" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E12</label>
      <input type="text" name="E12" placeholder="Field E12" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E14</label>
      <input type="text" name="E14" placeholder="Field E14" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E15</label>
      <input type="text" name="E15" placeholder="Field E15" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E18</label>
      <input type="text" name="E18" placeholder="Field E18" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E19</label>
      <input type="text" name="E19" placeholder="Field E19" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E22</label>
      <input type="text" name="E22" placeholder="Field E22" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E23</label>
      <input type="text" name="E23" placeholder="Field E23" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E24</label>
      <input type="text" name="E24" placeholder="Field E24" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F24</label>
      <input type="text" name="F24" placeholder="Field F24" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E25</label>
      <input type="text" name="E25" placeholder="Field E25" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F25</label>
      <input type="text" name="F25" placeholder="Field F25" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E26</label>
      <input type="text" name="E26" placeholder="Field E26" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F26</label>
      <input type="text" name="F26" placeholder="Field F26" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E27</label>
      <input type="text" name="E27" placeholder="Field E27" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F27</label>
      <input type="text" name="F27" placeholder="Field F27" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E28</label>
      <input type="text" name="E28" placeholder="Field E28" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F28</label>
      <input type="text" name="F28" placeholder="Field F28" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E30</label>
      <input type="text" name="E30" placeholder="Field E30" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E31</label>
      <input type="text" name="E31" placeholder="Field E31" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E32</label>
      <input type="text" name="E32" placeholder="Field E32" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F32</label>
      <input type="text" name="F32" placeholder="Field F32" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E33</label>
      <input type="text" name="E33" placeholder="Field E33" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F33</label>
      <input type="text" name="F33" placeholder="Field F33" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E34</label>
      <input type="text" name="E34" placeholder="Field E34" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F34</label>
      <input type="text" name="F34" placeholder="Field F34" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E35</label>
      <input type="text" name="E35" placeholder="Field E35" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F35</label>
      <input type="text" name="F35" placeholder="Field F35" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E36</label>
      <input type="text" name="E36" placeholder="Field E36" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F36</label>
      <input type="text" name="F36" placeholder="Field F36" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E38</label>
      <input type="text" name="E38" placeholder="Field E38" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E39</label>
      <input type="text" name="E39" placeholder="Field E39" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E43</label>
      <input type="text" name="E43" placeholder="Field E43" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field H43</label>
      <input type="text" name="H43" placeholder="Field H43" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E44</label>
      <input type="text" name="E44" placeholder="Field E44" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E45</label>
      <input type="text" name="E45" placeholder="Field E45" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E46</label>
      <input type="text" name="E46" placeholder="Field E46" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E47</label>
      <input type="text" name="E47" placeholder="Field E47" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E48</label>
      <input type="text" name="E48" placeholder="Field E48" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field G48</label>
      <input type="text" name="G48" placeholder="Field G48" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E49</label>
      <input type="text" name="E49" placeholder="Field E49" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field G49</label>
      <input type="text" name="G49" placeholder="Field G49" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E50</label>
      <input type="text" name="E50" placeholder="Field E50" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E51</label>
      <input type="text" name="E51" placeholder="Field E51" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field G51</label>
      <input type="text" name="G51" placeholder="Field G51" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E52</label>
      <input type="text" name="E52" placeholder="Field E52" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field G52</label>
      <input type="text" name="G52" placeholder="Field G52" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E53</label>
      <input type="text" name="E53" placeholder="Field E53" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field G53</label>
      <input type="text" name="G53" placeholder="Field G53" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E54</label>
      <input type="text" name="E54" placeholder="Field E54" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field E57</label>
      <input type="text" name="E57" placeholder="Field E57" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F58</label>
      <input type="text" name="F58" placeholder="Field F58" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Field F59</label>
      <input type="text" name="F59" placeholder="Field F59" class="w-full border px-3 py-2 rounded" />
    </div>
    
    <button type="submit" class="mt-6 bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
  </form>
</div>
` } />
    </div>
  );
}
